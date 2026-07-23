import React, { useState } from 'react';
import type { TranslationResult } from '../../types';
import { CheckCircle, AlertOctagon, HelpCircle, ShieldCheck, Cpu, Code2, Clock } from 'lucide-react';

interface ResultCardProps {
  result: TranslationResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const [showHypotheses, setShowHypotheses] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);

  const winning = result.winningHypothesis;
  const naive = result.alternativeHypotheses[0];

  return (
    <div className="space-y-4">
      
      {/* Primary Answer Hero Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>Translation Result for:</span>
              <span className="text-slate-200 italic">"{result.question}"</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white mt-2 tracking-tight flex items-center gap-3">
              {result.finalAnswer}
            </h2>
          </div>

          {/* Trust Score & Execution Speed */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              <div>
                <div className="text-[10px] uppercase tracking-wider font-bold text-emerald-500">Trust Score</div>
                <div className="text-base font-black">{result.trustScore}%</div>
              </div>
            </div>

            <div className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300 flex items-center gap-1.5 text-xs font-mono">
              <Clock className="h-4 w-4 text-slate-400" />
              <span>{result.executionTimeMs} ms</span>
            </div>
          </div>
        </div>

        {/* Diagnostic Panel if 0 Result or Low Confidence */}
        {result.diagnostic && result.diagnostic.isZeroResult && (
          <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-300 text-sm">
              <AlertOctagon className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Empirical Root Cause Diagnosis (Why 0 Matches?):</span>
            </div>
            <p className="text-slate-200 font-semibold">{result.diagnostic.rootCause}</p>

            <div className="space-y-1 pt-1 text-slate-300 text-[11px]">
              {result.diagnostic.detailedAnalysis.map((item, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="text-amber-400">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {result.diagnostic.suggestedFollowUps.length > 0 && (
              <div className="pt-2 border-t border-amber-500/20 text-[11px]">
                <span className="font-bold text-amber-400">Suggested Follow-up Questions:</span>
                <div className="flex items-center gap-2 flex-wrap mt-1">
                  {result.diagnostic.suggestedFollowUps.map((s, idx) => (
                    <span key={idx} className="px-2 py-1 rounded bg-slate-900 text-slate-200 border border-amber-500/20 font-mono">
                      "{s}"
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step-by-Step Transparency Rationale */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 cursor-pointer"
            >
              <Cpu className="h-4 w-4" />
              <span>{showExplanation ? 'Hide Reasoning Steps' : 'Show Step-by-Step Reasoning'}</span>
            </button>

            <button
              onClick={() => setShowHypotheses(!showHypotheses)}
              className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 cursor-pointer"
            >
              <Code2 className="h-4 w-4" />
              <span>{showHypotheses ? 'Hide Hypothesis Comparison' : 'Compare with Naive API Search'}</span>
            </button>
          </div>

          {showExplanation && (
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Transparent Execution Audit Log:
              </span>
              <div className="space-y-1.5 pt-1">
                {result.explanationSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Naive vs Semantic Comparison Drawer */}
          {showHypotheses && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              
              {/* Naive Hypothesis */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-red-500/30 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-red-400 flex items-center gap-1">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Naive System Approach
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 text-[10px] font-bold">
                    Result: {naive ? naive.matchedRecords.length : 0} items
                  </span>
                </div>
                <p className="text-slate-400 text-[11px]">{naive?.description}</p>
                <div className="font-mono text-[10px] p-2 rounded bg-slate-900 text-red-300 truncate">
                  WHERE {naive?.filterExpression}
                </div>
                <p className="text-red-400/90 text-[11px] italic">
                  ❌ Returns wrong number because official owner field is blank and dead stages are ignored.
                </p>
              </div>

              {/* Winning Semantic Hypothesis */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/40 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Discovered Semantic Model
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                    Result: {winning.matchedRecords.length} items
                  </span>
                </div>
                <p className="text-slate-300 text-[11px]">{winning.description}</p>
                <div className="font-mono text-[10px] p-2 rounded bg-slate-900 text-emerald-300 truncate">
                  WHERE {winning.filterExpression}
                </div>
                <p className="text-emerald-400/90 text-[11px] font-medium">
                  ✅ Correctly maps hand-typed text owner, resolves nicknames, and filters out 'Dead Leads'.
                </p>
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
};

function Sparkles(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}
