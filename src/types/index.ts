export type PlatformType = 'crm' | 'jira' | 'drive' | 'custom_api';

export type DetectedSemantics =
  | 'OFFICIAL_OWNER'
  | 'FREE_TEXT_OWNER'
  | 'SYSTEM_STATUS'
  | 'CUSTOM_STAGE_NAME'
  | 'PRIORITY_SETTING'
  | 'EMBEDDED_TITLE_TAG'
  | 'FOLDER_PATH'
  | 'TEXT_NOTES';

export interface ColumnProfile {
  key: string;
  label: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'stage' | 'path';
  uniqueValueCount: number;
  sampleValues: string[];
  detectedSemantic?: DetectedSemantics;
  confidence: number;
  notes?: string;
}

export interface EntityCluster {
  canonicalName: string;
  aliases: string[];
  matchScore: number;
  sourceColumnKey: string;
}

export interface SchemaQuirk {
  id: string;
  title: string;
  severity: 'high' | 'medium' | 'info';
  description: string;
  impactedFields: string[];
  mitigation: string;
}

export interface DatasetProfile {
  datasetId: string;
  datasetName: string;
  platform: PlatformType;
  totalRecords: number;
  columns: ColumnProfile[];
  detectedQuirks: SchemaQuirk[];
  entityClusters: EntityCluster[];
  stageMappings: Record<string, 'OPEN' | 'WON' | 'LOST' | 'ARCHIVED'>;
}

export interface RawRecord {
  id: string;
  [key: string]: any;
}

export interface QueryHypothesis {
  id: string;
  name: string;
  description: string;
  mappedFields: {
    targetConcept: string;
    actualFieldKey: string;
    actualFieldLabel: string;
    rationale: string;
  }[];
  filterExpression: string;
  matchedRecords: RawRecord[];
  confidence: number;
  isWinning: boolean;
}

export interface DiagnosticReport {
  isZeroResult: boolean;
  isLowConfidence: boolean;
  rootCause: string;
  detailedAnalysis: string[];
  entityCheck: {
    searchedName: string;
    matchesFoundTotal: number;
    locationsMatched: string[];
  };
  statusBreakdown: Record<string, number>;
  suggestedFollowUps: string[];
}

export interface TranslationResult {
  question: string;
  datasetName: string;
  platform: PlatformType;
  finalAnswer: string;
  matchedCount: number;
  trustScore: number;
  winningHypothesis: QueryHypothesis;
  alternativeHypotheses: QueryHypothesis[];
  explanationSteps: string[];
  diagnostic?: DiagnosticReport;
  records: RawRecord[];
  quirksLeveraged: SchemaQuirk[];
  executionTimeMs: number;
}
