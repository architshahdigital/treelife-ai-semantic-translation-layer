import type { SaaSConnector } from './baseConnector';
import { MESSY_CRM_DATA } from '../data/messyCrmData';
import { MESSY_JIRA_DATA } from '../data/messyJiraData';
import { MESSY_DRIVE_DATA } from '../data/messyDriveData';
import { profileDataset } from '../engine/profiler';
import type { DatasetProfile, RawRecord } from '../types';

export class CrmConnector implements SaaSConnector {
  id = 'crm-pipedrive-messy';
  name = 'Real-World Messy CRM (Pipedrive/HubSpot Clone)';
  platform: SaaSConnector['platform'] = 'crm';
  description = 'Simulates hand-typed owner text columns ("Assigned To"), abandoned official owner fields, and implicit "Dead Leads" stages.';

  async fetchRecords(): Promise<RawRecord[]> {
    return MESSY_CRM_DATA;
  }

  getProfile(): DatasetProfile {
    return profileDataset(this.id, this.name, this.platform, MESSY_CRM_DATA);
  }
}

export class JiraConnector implements SaaSConnector {
  id = 'jira-projects-messy';
  name = 'Project Management Tool (Messy Jira Workspace)';
  platform: SaaSConnector['platform'] = 'jira';
  description = 'Simulates priority flags stuffed in issue title tags ("[URGENT]"), custom assignees, and unassigned system fields.';

  async fetchRecords(): Promise<RawRecord[]> {
    return MESSY_JIRA_DATA;
  }

  getProfile(): DatasetProfile {
    return profileDataset(this.id, this.name, this.platform, MESSY_JIRA_DATA);
  }
}

export class DriveConnector implements SaaSConnector {
  id = 'drive-storage-messy';
  name = 'File Storage & Cloud Drive (Google Drive Hierarchy)';
  platform: SaaSConnector['platform'] = 'drive';
  description = 'Simulates business state and lifecycle implicit in deep folder paths ("/Archive/Dead_Projects/") rather than system tags.';

  async fetchRecords(): Promise<RawRecord[]> {
    return MESSY_DRIVE_DATA;
  }

  getProfile(): DatasetProfile {
    return profileDataset(this.id, this.name, this.platform, MESSY_DRIVE_DATA);
  }
}
