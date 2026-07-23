import React, { useState } from 'react';
import type { RawRecord } from '../../types';
import { Table, Search, Eye, FileCode } from 'lucide-react';

interface DataGridProps {
  records: RawRecord[];
  title?: string;
}

export const DataGrid: React.FC<DataGridProps> = ({ records, title = 'Matching Verified Records' }) => {
  const [filterText, setFilterText] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<RawRecord | null>(null);

  if (!records || records.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-2">
        <Table className="h-8 w-8 text-slate-600 mx-auto" />
        <h3 className="text-sm font-semibold text-slate-400">No Matching Records to Display</h3>
        <p className="text-xs text-slate-500">
          The translation layer filtered out records based on your semantic constraints.
        </p>
      </div>
    );
  }

  const keys = Object.keys(records[0]).filter((k) => k !== 'id');

  const filteredRecords = records.filter((r) => {
    if (!filterText) return true;
    return Object.values(r).some((v) =>
      String(v || '').toLowerCase().includes(filterText.toLowerCase())
    );
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Table className="h-4 w-4 text-emerald-400" />
            {title} ({records.length})
          </h3>
          <p className="text-xs text-slate-400">
            Pulled directly based on discovered client field mappings
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter records..."
            className="bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 rounded-lg py-1.5 pl-8 pr-3 w-48 focus:outline-none focus:border-emerald-500"
          />
          <Search className="h-3.5 w-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Table View */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-mono text-[11px]">
              <th className="py-2.5 px-4">ID</th>
              {keys.map((k) => (
                <th key={k} className="py-2.5 px-4 font-semibold">
                  {formatLabel(k)}
                </th>
              ))}
              <th className="py-2.5 px-4 text-right">Inspect</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
            {filteredRecords.map((rec) => (
              <tr key={rec.id} className="hover:bg-slate-800/40 transition-all">
                <td className="py-2.5 px-4 font-mono font-bold text-emerald-400">{rec.id}</td>
                {keys.map((k) => {
                  const val = rec[k];
                  const isOwnerCol = k.includes('assigned') || k.includes('owner') || k.includes('modified');
                  const isStageCol = k.includes('stage') || k.includes('status') || k.includes('folder');

                  return (
                    <td key={k} className="py-2.5 px-4 text-slate-300 max-w-[200px] truncate">
                      {isOwnerCol ? (
                        <span className="font-semibold text-teal-300 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                          {String(val || 'N/A')}
                        </span>
                      ) : isStageCol ? (
                        <span className="font-medium text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          {String(val || 'N/A')}
                        </span>
                      ) : (
                        String(val ?? 'N/A')
                      )}
                    </td>
                  );
                })}
                <td className="py-2.5 px-4 text-right">
                  <button
                    onClick={() => setSelectedRecord(rec)}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* JSON Inspector Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <FileCode className="h-4 w-4 text-emerald-400" />
                Raw Data Record ({selectedRecord.id})
              </h4>
              <button
                onClick={() => setSelectedRecord(null)}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Close
              </button>
            </div>
            <pre className="bg-slate-950 p-4 rounded-xl text-xs font-mono text-emerald-400 overflow-y-auto max-h-80 border border-slate-800">
              {JSON.stringify(selectedRecord, null, 2)}
            </pre>
          </div>
        </div>
      )}

    </div>
  );
};

function formatLabel(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase());
}
