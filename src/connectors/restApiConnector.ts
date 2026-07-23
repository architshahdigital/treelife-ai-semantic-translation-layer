import type { SaaSConnector } from './baseConnector';
import { profileDataset } from '../engine/profiler';
import type { DatasetProfile, RawRecord } from '../types';

export class CustomApiConnector implements SaaSConnector {
  id = 'custom-evaluator-api';
  name = 'Custom Evaluator Data Source (JSON / REST API)';
  platform: SaaSConnector['platform'] = 'custom_api';
  description = 'Allows evaluators to paste custom JSON data or connect a custom REST endpoint to test any messy schema.';

  private records: RawRecord[];

  constructor(customRecords?: RawRecord[]) {
    this.records = customRecords || [
      {
        id: 'CUSTOM-01',
        lead_name: 'Acme Renewal',
        lead_owner_text: 'Ishaan K',
        stage: 'Active Pitch',
        official_owner: null
      },
      {
        id: 'CUSTOM-02',
        lead_name: 'Stark Security Audit',
        lead_owner_text: 'Ishaan',
        stage: 'Dead Folder',
        official_owner: null
      }
    ];
  }

  setRecords(newRecords: RawRecord[]) {
    this.records = newRecords;
  }

  async fetchRecords(): Promise<RawRecord[]> {
    return this.records;
  }

  getProfile(): DatasetProfile {
    return profileDataset(this.id, this.name, this.platform, this.records);
  }
}
