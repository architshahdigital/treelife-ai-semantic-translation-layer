import type { DatasetProfile, RawRecord, DiagnosticReport } from '../types';

/**
 * Root Cause Zero-Result & Ambiguity Diagnostic Engine
 * Performs empirical diagnostic tree search when a query yields 0 results or questionable matches.
 */
export function diagnoseZeroResult(
  _question: string,
  targetPerson: string | null,
  targetStatus: string | null,
  profile: DatasetProfile,
  records: RawRecord[]
): DiagnosticReport {
  if (!targetPerson) {
    return {
      isZeroResult: true,
      isLowConfidence: true,
      rootCause: 'No target person or owner entity could be extracted from the question.',
      detailedAnalysis: [
        'The query parser could not map any token to a recognized team member name.',
        'Checked columns: ' + profile.columns.map((c) => c.key).join(', ')
      ],
      entityCheck: {
        searchedName: 'N/A',
        matchesFoundTotal: 0,
        locationsMatched: []
      },
      statusBreakdown: {},
      suggestedFollowUps: ['Try specifying a team member by name (e.g., Garima, Ishan, Rahul, Alex).']
    };
  }

  // 1. Search for target person across ALL string columns regardless of status
  const matchedPersonRecords: RawRecord[] = [];
  const matchedColumns = new Set<string>();

  for (const record of records) {
    let matchedInRecord = false;
    for (const col of profile.columns) {
      const val = String(record[col.key] || '').toLowerCase();
      if (val.includes(targetPerson.toLowerCase())) {
        matchedInRecord = true;
        matchedColumns.add(col.label);
      }
    }
    if (matchedInRecord) {
      matchedPersonRecords.push(record);
    }
  }

  const matchesFoundTotal = matchedPersonRecords.length;

  // 2. Build Stage / Status breakdown for this person's records
  const statusBreakdown: Record<string, number> = {};
  for (const rec of matchedPersonRecords) {
    const stageVal = String(rec.pipeline_stage || rec.status || rec.folder_path || 'Unknown');
    statusBreakdown[stageVal] = (statusBreakdown[stageVal] || 0) + 1;
  }

  // 3. Determine precise Root Cause
  let rootCause = '';
  const detailedAnalysis: string[] = [];
  const suggestedFollowUps: string[] = [];

  if (matchesFoundTotal === 0) {
    rootCause = `Entity '${targetPerson}' does not exist in any owner column or text record.`;
    detailedAnalysis.push(`Searched all ${profile.totalRecords} records across free-text and system columns.`);
    detailedAnalysis.push(`No exact or alias matches were found for '${targetPerson}'.`);
    suggestedFollowUps.push(`Check if '${targetPerson}' goes by a nickname or spelling variant.`);
    suggestedFollowUps.push('Show all active deals across all team members.');
  } else {
    // Person exists, but filtered criteria (e.g., open/active) returned 0
    const deadOrLostCount = Object.entries(statusBreakdown)
      .filter(([stage, _]) => {
        const s = stage.toLowerCase();
        return s.includes('dead') || s.includes('lost') || s.includes('archive') || s.includes('terminated');
      })
      .reduce((sum, [_, count]) => sum + count, 0);

    const wonCount = Object.entries(statusBreakdown)
      .filter(([stage, _]) => {
        const s = stage.toLowerCase();
        return s.includes('won') || s.includes('signed');
      })
      .reduce((sum, [_, count]) => sum + count, 0);

    if (deadOrLostCount + wonCount === matchesFoundTotal) {
      rootCause = `${targetPerson} has ${matchesFoundTotal} total records, but ZERO are currently active.`;
      detailedAnalysis.push(`Found ${matchesFoundTotal} total records linked to '${targetPerson}' in custom column '${Array.from(matchedColumns).join(', ')}'.`);
      if (deadOrLostCount > 0) {
        detailedAnalysis.push(`${deadOrLostCount} records are parked in dead/lost stages (e.g., 'Dead Leads', 'Closed Lost').`);
      }
      if (wonCount > 0) {
        detailedAnalysis.push(`${wonCount} records are already successfully 'Closed Won'.`);
      }
      detailedAnalysis.push('The translation layer correctly excluded inactive/dead records from the active count.');

      suggestedFollowUps.push(`Show all dead/lost leads owned by ${targetPerson}.`);
      suggestedFollowUps.push(`Show closed won deals owned by ${targetPerson}.`);
    } else {
      rootCause = `${targetPerson} has records, but they were filtered out by status criteria '${targetStatus || 'active'}'.`;
      detailedAnalysis.push(`Found ${matchesFoundTotal} records associated with ${targetPerson}.`);
      detailedAnalysis.push(`Stage distribution: ${Object.entries(statusBreakdown).map(([k, v]) => `${k} (${v})`).join(', ')}.`);
    }
  }

  return {
    isZeroResult: true,
    isLowConfidence: matchesFoundTotal > 0 && matchesFoundTotal < 2,
    rootCause,
    detailedAnalysis,
    entityCheck: {
      searchedName: targetPerson,
      matchesFoundTotal,
      locationsMatched: Array.from(matchedColumns)
    },
    statusBreakdown,
    suggestedFollowUps
  };
}
