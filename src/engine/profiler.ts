import type { DatasetProfile, ColumnProfile, SchemaQuirk, EntityCluster, RawRecord, PlatformType } from '../types';

/**
 * Heuristic Schema & Value Profiler
 * Combines field-name pattern heuristics with value-distribution checks to infer implicit semantics.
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

  const sample = records[0];
  const keys = Object.keys(sample).filter((k) => k !== 'id');

  const columns: ColumnProfile[] = [];
  const detectedQuirks: SchemaQuirk[] = [];
  const entityClusters: EntityCluster[] = [];
  const stageMappings: Record<string, 'OPEN' | 'WON' | 'LOST' | 'ARCHIVED'> = {};

  const nameOccurrencesByColumn: Record<string, Set<string>> = {};
  const seedNames = ['garima', 'gari', 'ishan', 'rahul', 'alex', 'sarah'];
  const terminalStageTerms = ['dead', 'lost', 'archive', 'terminated', 'cancelled'];

  for (const key of keys) {
    const values = records.map((r) => r[key]).filter((v) => v !== null && v !== undefined && v !== '');
    const stringValues = values.map((v) => String(v));
    const uniqueValues = Array.from(new Set(stringValues));
    const sampleValues = uniqueValues.slice(0, 5);

    let type: ColumnProfile['type'] = 'string';
    if (key.includes('stage') || key.includes('status') || key.includes('phase')) type = 'stage';
    else if (key.includes('path') || key.includes('folder')) type = 'path';
    else if (values.every((v) => typeof v === 'number')) type = 'number';

    let detectedSemantic: ColumnProfile['detectedSemantic'] = undefined;
    let confidence = 0.5;
    let notes = '';

    // 1. Detect Official Owner vs Free-Text Owner via Field Name & Value Inspection
    const isOfficialOwnerKey = key === 'official_owner' || key === 'system_assignee' || key === 'owner_id';
    if (isOfficialOwnerKey) {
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
    } else {
      // Value distribution check: Check if column values contain human names
      const containsHumanNames = stringValues.some((v) =>
        seedNames.some((name) => v.toLowerCase().includes(name))
      );
      const isOwnerFieldHint =
        key.includes('assigned') ||
        key.includes('owner') ||
        key.includes('assignee') ||
        key.includes('modified') ||
        key.includes('lead');

      if (containsHumanNames || isOwnerFieldHint) {
        detectedSemantic = 'FREE_TEXT_OWNER';
        confidence = 0.9;
        notes = 'Primary text column containing human name assignments.';
        nameOccurrencesByColumn[key] = new Set(uniqueValues);
      }
    }

    // 2. Detect Stage & Folder Hierarchy via Value Inspection (ANY column containing terminal stage terms)
    const containsTerminalStageTerms = stringValues.some((v) =>
      terminalStageTerms.some((term) => v.toLowerCase().includes(term))
    );

    if (containsTerminalStageTerms || type === 'stage' || type === 'path') {
      if (containsTerminalStageTerms) {
        detectedQuirks.push({
          id: `quirk-dead-stage-${key}`,
          title: `Implicit State Encoding in '${key}'`,
          severity: 'high',
          description: `Custom values in '${key}' (e.g. 'Dead Leads', '/Archive/') contain implicit 'Lost/Archived' status, even though official system status says 'open'.`,
          impactedFields: [key],
          mitigation: 'Interpret stage names semantically from value vocabulary rather than binary status.'
        });
      }

      for (const val of uniqueValues) {
        const lower = val.toLowerCase();
        if (terminalStageTerms.some((term) => lower.includes(term))) {
          stageMappings[val] = 'LOST';
        } else if (lower.includes('won') || lower.includes('signed') || lower.includes('closed won')) {
          stageMappings[val] = 'WON';
        } else {
          stageMappings[val] = 'OPEN';
        }
      }
    }

    // 3. Detect Priority Tags in Titles
    if (key.includes('title') || key.includes('name') || key.includes('file')) {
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

  // 4. Build Entity Clusters for Owner Aliases
  for (const [colKey, nameSet] of Object.entries(nameOccurrencesByColumn)) {
    const names = Array.from(nameSet);
    const clustersMap: Record<string, string[]> = {};

    for (const name of names) {
      if (!name || name.length < 2) continue;
      const firstWord = name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
      const prefixKey = firstWord.substring(0, 4);

      if (!clustersMap[prefixKey]) {
        clustersMap[prefixKey] = [];
      }
      clustersMap[prefixKey].push(name);
    }

    for (const [_, aliases] of Object.entries(clustersMap)) {
      if (aliases.length > 0) {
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
