import React from 'react';
import { Database, ShieldCheck, Sparkles, Server, Code } from 'lucide-react';

interface HeaderProps {
  datasetName: string;
  totalRecords: number;
  quirkCount: number;
  onOpenEvaluatorModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  datasetName,
  totalRecords,
  quirkCount,
  onOpenEvaluatorModal
}) => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white tracking-tight">Treelife AI</h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Translation Layer 2.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Autonomous Semantic Business Data Translation & Diagnostic Engine
            </p>
          </div>
        </div>

        {/* Live System Diagnostics & Evaluator Control */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
            <Server className="h-3.5 w-3.5 text-teal-400" />
            <span className="text-slate-400">Target:</span>
            <span className="font-semibold text-slate-200">{datasetName}</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300">
            <Database className="h-3.5 w-3.5 text-indigo-400" />
            <span>{totalRecords} Records</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-400 font-medium">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{quirkCount} Discovered Quirks</span>
          </div>

          <button
            onClick={onOpenEvaluatorModal}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium text-xs shadow-md transition-all cursor-pointer"
          >
            <Code className="h-3.5 w-3.5" />
            <span>Test Your Own CRM / API</span>
          </button>
        </div>

      </div>
    </header>
  );
};
