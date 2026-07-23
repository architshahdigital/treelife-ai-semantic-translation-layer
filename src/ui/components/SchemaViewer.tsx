import React, { useState } from 'react';
import type { DatasetProfile } from '../../types';
import { AlertTriangle, Tag, Users, CheckCircle2, ChevronRight, Layers } from 'lucide-react';

interface SchemaViewerProps {
  profile: DatasetProfile;
}

export const SchemaViewer: React.FC<SchemaViewerProps> = ({ profile }) => {
  const [activeTab, setActiveTab] = useState<'quirks' | 'columns' | 'clusters'>('quirks');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="h-4 w-4 text-teal-400" />
            Autonomous Profiler Insights
          </h2>
          <p className="text-xs text-slate-400">
            Discovered Data Dictionary & Schema Anomalies for {profile.datasetName}
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('quirks')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'quirks'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Discovered Quirks ({profile.detectedQuirks.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('columns')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'columns'
                ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            <span>Columns ({profile.columns.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('clusters')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'clusters'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Entity Clusters ({profile.entityClusters.length})</span>
          </button>
        </div>
      </div>

      {/* Content Panels */}
      <div className="pt-4">
        {activeTab === 'quirks' && (
          <div className="space-y-3">
            {profile.detectedQuirks.map((q) => (
              <div
                key={q.id}
                className="p-3.5 rounded-xl bg-slate-950/60 border border-amber-500/20 hover:border-amber-500/40 transition-all flex items-start gap-3"
              >
                <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-amber-300">{q.title}</span>
                    <span className="px-2 py-0.5 text-[10px] uppercase font-bold rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {q.severity} Severity
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{q.description}</p>
                  <div className="text-slate-400 pt-1 flex items-center gap-1 font-mono text-[11px]">
                    <ChevronRight className="h-3 w-3 text-teal-400 shrink-0" />
                    <span className="text-teal-400 font-semibold">Mitigation Strategy:</span> {q.mitigation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'columns' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {profile.columns.map((c) => (
              <div
                key={c.key}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-all text-xs"
              >
                <div className="flex items-center justify-between pb-1">
                  <span className="font-bold text-slate-200 font-mono">{c.key}</span>
                  {c.detectedSemantic && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">
                      {c.detectedSemantic}
                    </span>
                  )}
                </div>
                <div className="text-slate-400 text-[11px] space-y-1">
                  <p>Type: <span className="text-slate-300">{c.type}</span> | Unique: <span className="text-slate-300">{c.uniqueValueCount}</span></p>
                  <p className="truncate">Samples: <span className="text-slate-300">{c.sampleValues.join(', ')}</span></p>
                  {c.notes && <p className="text-teal-400/90 italic">{c.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'clusters' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {profile.entityClusters.map((cluster, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-slate-950/60 border border-indigo-500/20 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    Canonical: {cluster.canonicalName}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Column: {cluster.sourceColumnKey}</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-slate-400 text-[11px]">Discovered Aliases:</span>
                  {cluster.aliases.map((alias, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px] font-mono"
                    >
                      "{alias}"
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
