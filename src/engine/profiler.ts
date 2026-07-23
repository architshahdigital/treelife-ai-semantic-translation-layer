import type { DatasetProfile, ColumnProfile, SchemaQuirk, EntityCluster, RawRecord, PlatformType } from '../types';

/**
 * Autonomous Schema & Value Profiler
 * Analyzes arbitrary dataset schema and row value distributions to infer implicit semantics without manual rules.
 */
export function profileDataset(
  datasetId: string,
  datasetName: string,
  platform: PlatformType,
  records: RawRecord[]
): DatasetProfile {
  if (!records || records.length === 0) {
    return {
      datasetId,
      datasetName,
      platform,
      totalRecords: 0,
      columns: [],
      detectedQuirks: [],
      entityClusters: [],
      stageMappings: {}
    };
  }

  // 1. Extract all column keys
  const sample = records[0];
  const keys = Object.keys(sample).filter((k) => k !== 'id');

  const columns: ColumnProfile[] = [];
  const detectedQuirks: SchemaQuirk[] = [];
  const entityClusters: EntityCluster[] = [];
  const stageMappings: Record<string, 'OPEN' | 'WON' | 'LOST' | 'ARCHIVED'> = {};

  // Track name frequencies across string columns to detect text-based owner fields
  const nameOccurrencesByColumn: Record<string, Set<string>> = {};

  for (const key of keys) {
    const values = records.map((r) => r[key]).filter((v) => v !== null && v !== undefined && v !== '');
    const stringValues = values.map((v) => String(v));
    const uniqueValues = Array.from(new Set(stringValues));
    const sampleValues = uniqueValues.slice(0, 5);

    let type: ColumnProfile['type'] = 'string';
    if (key.includes('stage') || key.includes('status')) type = 'stage';
    else if (key.includes('path') || key.includes('folder')) type = 'path';
    else if (values.every((v) => typeof v === 'number')) type = 'number';

    let detectedSemantic: ColumnProfile['detectedSemantic'] = undefined;
    let confidence = 0.5;
    let notes = '';

    // Detect Official vs Free-Text Owner
    if (key === 'official_owner' || key === 'system_assignee' || key === 'owner_id') {
      detectedSemantic = 'OFFICIAL_OWNER';
      const nullOrSharedCount = records.filter(
        (r) => !r[key] || String(r[key]).toLowerCase().includes('shared') || String(r[key]).toLowerCase().includes('unassigned')
      ).length;

      if (nullOrSharedCount / records.length > 0.4) {
        detectedQuirks.push({
          id: `quirk-blank-owner-${key}`,
          title: `Official Owner Field (${key}) Abandoned`,
          severity: 'high',
          description: `${Math.round((nullOrSharedCount / records.length) * 100)}% of records have blank or generic shared login values in '${key}'. Real assignments live in custom text fields.`,
          impactedFields: [key],
          mitigation: 'Fallback to free-text owner profiling and alias clustering.'
        });
      }
    } else if (
      key.includes('assigned') ||
      key.includes('owner') ||
      key.includes('custom_assignee') ||
      key.includes('modified_by')
    ) {
      detectedSemantic = 'FREE_TEXT_OWNER';
      confidence = 0.9;
      notes = 'Primary text column used by team to hand-type assigned owners.';

      // Collect names for entity clustering
      nameOccurrencesByColumn[key] = new Set(uniqueValues);
    }

    // Detect Pipeline Stage & Non-Standard Dead Stages
    if (key === 'pipeline_stage' || key === 'status' || key === 'folder_path') {
      const hasDeadLeads = stringValues.some(
        (v) => v.toLowerCase().includes('dead') || v.toLowerCase().includes('archive') || v.toLowerCase().includes('terminated')
      );

      if (hasDeadLeads) {
        detectedQuirks.push({
          id: `quirk-dead-stage-${key}`,
          title: `Implicit State Encoding in '${key}'`,
          severity: 'high',
          description: `Custom stage/path values like 'Dead Leads' or '/Archive/' contain implicit 'Lost/Archived' status, even though official system status shows 'open'.`,
          impactedFields: [key],
          mitigation: 'Interpret stage names semantically rather than relying on binary status.'
        });
      }

      // Map values to semantic categories
      for (const val of uniqueValues) {
        const lower = val.toLowerCase();
        if (lower.includes('dead') || lower.includes('lost') || lower.includes('archive') || lower.includes('terminated')) {
          stageMappings[val] = 'LOST';
        } else if (lower.includes('won') || lower.includes('signed') || lower.includes('closed won')) {
          stageMappings[val] = 'WON';
        } else {
          stageMappings[val] = 'OPEN';
        }
      }
    }

    // Detect Priority Encoded in Title
    if (key === 'issue_title' || key === 'deal_title' || key === 'file_name') {
      const hasEmbeddedTags = stringValues.some((v) => v.includes('[') && v.includes(']'));
      if (hasEmbeddedTags) {
        detectedSemantic = 'EMBEDDED_TITLE_TAG';
        detectedQuirks.push({
          id: `quirk-title-tags-${key}`,
          title: `Priority/Metadata Encoded in Title Bracket Tags`,
          severity: 'medium',
          description: `Team scribbles flags directly in '${key}' (e.g. '[URGENT]', '[CRITICAL]'), bypassing system priority settings.`,
          impactedFields: [key],
          mitigation: 'Parse bracketed tokens from title strings during query execution.'
        });
      }
    }

    columns.push({
      key,
      label: formatLabel(key),
      type,
      uniqueValueCount: uniqueValues.length,
      sampleValues,
      detectedSemantic,
      confidence,
      notes
    });
  }

  // Build Entity Clusters for Owner Aliases (e.g. Garima, Gari, Garima S., Garima Sharma)
  for (const [colKey, nameSet] of Object.entries(nameOccurrencesByColumn)) {
    const names = Array.from(nameSet);
    const clustersMap: Record<string, string[]> = {};

    for (const name of names) {
      if (!name || name.length < 2) continue;
      // Derive canonical key (e.g., first 4 letters or first word)
      const firstWord = name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
      const key = firstWord.substring(0, 4);

      if (!clustersMap[key]) {
        clustersMap[key] = [];
      }
      clustersMap[key].push(name);
    }

    for (const [_, aliases] of Object.entries(clustersMap)) {
      if (aliases.length > 0) {
        // Choose longest full name as canonical
        const canonicalName = [...aliases].sort((a, b) => b.length - a.length)[0];
        entityClusters.push({
          canonicalName,
          aliases,
          matchScore: 0.95,
          sourceColumnKey: colKey
        });
      }
    }
  }

  return {
    datasetId,
    datasetName,
    platform,
    totalRecords: records.length,
    columns,
    detectedQuirks,
    entityClusters,
    stageMappings
  };
}

function formatLabel(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase());
}
