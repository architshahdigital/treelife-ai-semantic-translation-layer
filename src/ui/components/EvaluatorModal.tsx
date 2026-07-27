import React, { useState } from 'react';
import { Code, Server, Check, AlertCircle, RefreshCw, X, Info } from 'lucide-react';
import type { RawRecord } from '../../types';

interface EvaluatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadCustomRecords: (records: RawRecord[], datasetName: string) => void;
}

export const EvaluatorModal: React.FC<EvaluatorModalProps> = ({
  isOpen,
  onClose,
  onLoadCustomRecords
}) => {
  const [jsonText, setJsonText] = useState(
    JSON.stringify(
      [
        {
          id: 'DEAL-9901',
          deal_name: 'Custom Client Enterprise Renewal',
          lead_owner_text: 'Garima Sharma',
          stage: 'Active Proposal',
          official_owner: null,
          created_date: '2026-07-01'
        },
        {
          id: 'DEAL-9902',
          deal_name: 'Custom Client Dead Account',
          lead_owner_text: 'Gari S.',
          stage: 'Dead Folder',
          official_owner: null,
          created_date: '2026-06-12'
        }
      ],
      null,
      2
    )
  );

  const [apiUrl, setApiUrl] = useState('');
  const [datasetName, setDatasetName] = useState('Evaluator Custom CRM API');
  const [errorMsg, setErrorMsg] = useState('');
  const [isFetching, setIsFetching] = useState(false);

  if (!isOpen) return null;

  const handleApplyJson = () => {
    try {
      setErrorMsg('');
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed)) {
        setErrorMsg('JSON root must be an array of record objects.');
        return;
      }
      onLoadCustomRecords(parsed, datasetName || 'Custom Evaluator Dataset');
      onClose();
    } catch (e: any) {
      setErrorMsg(`JSON Parse Error: ${e.message}`);
    }
  };

  const handleFetchApi = async () => {
    if (!apiUrl) return;
    setIsFetching(true);
    setErrorMsg('');
    try {
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
      const data = await res.json();

      let records = data;
      if (!Array.isArray(data) && data.data && Array.isArray(data.data)) {
        records = data.data;
      }

      if (!Array.isArray(records)) {
        throw new Error('API output must be an array or contain a "data" array property.');
      }

      onLoadCustomRecords(records, datasetName || 'Custom REST API Endpoint');
      onClose();
    } catch (e: any) {
      setErrorMsg(`API Fetch Failed (CORS / Auth Limitation): Direct browser fetching to production SaaS APIs (Pipedrive/Zoho) blocks unauthenticated requests due to CORS and missing Bearer tokens. Use Option A (JSON Paste) for local evaluator testing.`);
    } finally {
      setIsFetching(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-2xl w-full shadow-2xl space-y-5 relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Code className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Evaluator Test Suite: Custom Schema Inspector</h3>
              <p className="text-xs text-slate-400">
                Test the autonomous profiler on your own client datasets or raw JSON outputs.
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Technical Limitation Notice */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-teal-400">
            <Info className="h-3.5 w-3.5" />
            <span>Architecture Note on Live REST Fetching:</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Direct browser-side fetching to third-party SaaS APIs (Pipedrive, Zoho, Jira) will hit browser CORS policies and requires server-side API key injection. For evaluator testing without a proxy server, <b>Option A (JSON Paste)</b> is recommended.
          </p>
        </div>

        {/* Dataset Label Input */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-1">Dataset Label Name:</label>
          <input
            type="text"
            value={datasetName}
            onChange={(e) => setDatasetName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-emerald-500 font-mono"
          />
        </div>

        {/* Option A: Paste JSON */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>Option A: Paste Custom JSON Data Array (Recommended):</span>
            <span className="text-[11px] text-teal-400 font-medium">Bypasses CORS & Auth</span>
          </label>
          <textarea
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            rows={7}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-emerald-400 outline-none focus:border-emerald-500"
          />
        </div>

        {/* Option B: Connect REST Endpoint */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-semibold text-slate-300 block">Option B: CORS-Enabled Public REST Endpoint (URL):</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              placeholder="https://api.example.com/v1/public-deals"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-emerald-500 font-mono"
            />
            <button
              onClick={handleFetchApi}
              disabled={isFetching || !apiUrl}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
            >
              {isFetching ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Server className="h-3.5 w-3.5 text-teal-400" />}
              Fetch API
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleApplyJson}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-600/20 cursor-pointer flex items-center gap-1.5"
          >
            <Check className="h-4 w-4" />
            Apply & Profile Schema
          </button>
        </div>

      </div>
    </div>
  );
};
