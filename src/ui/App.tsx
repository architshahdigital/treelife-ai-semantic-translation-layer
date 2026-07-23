import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { QueryBar } from './components/QueryBar';
import { SchemaViewer } from './components/SchemaViewer';
import { ResultCard } from './components/ResultCard';
import { DataGrid } from './components/DataGrid';
import { EvaluatorModal } from './components/EvaluatorModal';

import { CrmConnector, JiraConnector, DriveConnector } from '../connectors/crmConnector';
import { CustomApiConnector } from '../connectors/restApiConnector';
import { translateAndExecuteQuery } from '../engine/queryEngine';
import type { DatasetProfile, TranslationResult, RawRecord, PlatformType } from '../types';
import { Database, Layers, CheckCircle2, ShieldAlert } from 'lucide-react';

export function App() {
  const [platform, setPlatform] = useState<PlatformType>('crm');
  const [datasetName, setDatasetName] = useState('Real-World Messy CRM (Pipedrive Clone)');
  const [records, setRecords] = useState<RawRecord[]>([]);
  const [profile, setProfile] = useState<DatasetProfile | null>(null);
  const [queryResult, setQueryResult] = useState<TranslationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEvaluatorModalOpen, setIsEvaluatorModalOpen] = useState(false);

  // Initialize connectors
  const crmConnector = new CrmConnector();
  const jiraConnector = new JiraConnector();
  const driveConnector = new DriveConnector();

  const loadDataset = async (targetPlatform: PlatformType, customData?: RawRecord[], customName?: string) => {
    setIsLoading(true);
    let loadedRecords: RawRecord[] = [];
    let currentProfile: DatasetProfile;

    if (targetPlatform === 'crm') {
      loadedRecords = await crmConnector.fetchRecords();
      currentProfile = crmConnector.getProfile();
      setDatasetName(crmConnector.name);
    } else if (targetPlatform === 'jira') {
      loadedRecords = await jiraConnector.fetchRecords();
      currentProfile = jiraConnector.getProfile();
      setDatasetName(jiraConnector.name);
    } else if (targetPlatform === 'drive') {
      loadedRecords = await driveConnector.fetchRecords();
      currentProfile = driveConnector.getProfile();
      setDatasetName(driveConnector.name);
    } else {
      const customConn = new CustomApiConnector(customData);
      loadedRecords = await customConn.fetchRecords();
      currentProfile = customConn.getProfile();
      setDatasetName(customName || customConn.name);
    }

    setPlatform(targetPlatform);
    setRecords(loadedRecords);
    setProfile(currentProfile);

    // Initial default search
    const defaultQuestion =
      targetPlatform === 'crm'
        ? 'How many open deals does Garima own?'
        : targetPlatform === 'jira'
        ? 'How many high priority tickets are assigned to Alex?'
        : targetPlatform === 'drive'
        ? 'Find active contracts modified by Garima'
        : 'How many open deals does Garima own?';

    const result = translateAndExecuteQuery(defaultQuestion, currentProfile, loadedRecords);
    setQueryResult(result);
    setIsLoading(false);
  };

  useEffect(() => {
    loadDataset('crm');
  }, []);

  const handleSearch = (question: string) => {
    if (!profile) return;
    setIsLoading(true);
    setTimeout(() => {
      const result = translateAndExecuteQuery(question, profile, records);
      setQueryResult(result);
      setIsLoading(false);
    }, 150);
  };

  const handleLoadCustomRecords = (customRecords: RawRecord[], customName: string) => {
    loadDataset('custom_api', customRecords, customName);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-white pb-16">
      
      {/* Top Header */}
      <Header
        datasetName={datasetName}
        totalRecords={records.length}
        quirkCount={profile?.detectedQuirks.length || 0}
        onOpenEvaluatorModal={() => setIsEvaluatorModalOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-6 pt-6 space-y-6">
        
        {/* Dataset Switcher Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-2">
            Switch Target SaaS Platform:
          </span>

          <button
            onClick={() => loadDataset('crm')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              platform === 'crm'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>Messy CRM (Pipedrive)</span>
          </button>

          <button
            onClick={() => loadDataset('jira')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              platform === 'jira'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Project Tool (Jira)</span>
          </button>

          <button
            onClick={() => loadDataset('drive')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              platform === 'drive'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>File Drive (Google Drive)</span>
          </button>

          <button
            onClick={() => setIsEvaluatorModalOpen(true)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              platform === 'custom_api'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-lg shadow-indigo-500/10'
                : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5 text-indigo-400" />
            <span>Evaluator Custom API / JSON</span>
          </button>
        </div>

        {/* Natural Language Query Bar */}
        <QueryBar onSearch={handleSearch} platform={platform} isLoading={isLoading} />

        {/* Hero Translation Result Card */}
        {queryResult && <ResultCard result={queryResult} />}

        {/* Discovered Data Dictionary & Schema Quirks */}
        {profile && <SchemaViewer profile={profile} />}

        {/* Raw Verified Records Grid */}
        {queryResult && <DataGrid records={queryResult.records} />}

      </main>

      {/* Evaluator Custom JSON Modal */}
      <EvaluatorModal
        isOpen={isEvaluatorModalOpen}
        onClose={() => setIsEvaluatorModalOpen(false)}
        onLoadCustomRecords={handleLoadCustomRecords}
      />
    </div>
  );
}

export default App;
