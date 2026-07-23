import type { DatasetProfile, PlatformType, RawRecord } from '../types';

export interface SaaSConnector {
  id: string;
  name: string;
  platform: PlatformType;
  description: string;
  fetchRecords(): Promise<RawRecord[]>;
  getProfile(): DatasetProfile;
}
