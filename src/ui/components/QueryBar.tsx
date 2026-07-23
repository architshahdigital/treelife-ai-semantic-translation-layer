import React, { useState } from 'react';
import { Search, Sparkles, HelpCircle } from 'lucide-react';
import type { PlatformType } from '../../types';

interface QueryBarProps {
  onSearch: (question: string) => void;
  platform: PlatformType;
  isLoading: boolean;
}

export const QueryBar: React.FC<QueryBarProps> = ({ onSearch, platform, isLoading }) => {
  const [question, setQuestion] = useState('How many open deals does Garima own?');

  const crmSuggestions = [
    'How many open deals does Garima own?',
    'Show lost deals for Ishan',
    'How many open deals does Rahul own?',
    'Show all closed won deals'
  ];

  const jiraSuggestions = [
    'How many high priority tickets are assigned to Alex?',
    'Show open security issues',
    'List all urgent tasks'
  ];

  const driveSuggestions = [
    'Find active contracts modified by Garima',
    'Show archived or dead project files',
    'List all PDF contracts'
  ];

  const suggestions =
    platform === 'crm'
      ? crmSuggestions
      : platform === 'jira'
      ? jiraSuggestions
      : driveSuggestions;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      onSearch(question);
    }
  };

  const handleSelectSuggestion = (suggested: string) => {
    setQuestion(suggested);
    onSearch(suggested);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            Ask a Business Question in Everyday Language:
          </label>
          <span className="text-xs text-slate-400">Zero Technical Knowledge Required</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. How many open deals does Garima own?"
              className="w-full bg-slate-950/80 border border-slate-700/80 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-100 placeholder-slate-500 text-sm rounded-xl py-3.5 pl-11 pr-4 transition-all outline-none"
            />
            <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 font-semibold text-white text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Translate & Execute</span>
              </>
            )}
          </button>
        </div>

        {/* Suggested Queries for Evaluators */}
        <div className="flex items-center gap-2 flex-wrap pt-2">
          <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
            <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
            Suggested Test Cases:
          </span>
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSuggestion(s)}
              className="px-3 py-1 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 rounded-lg text-xs text-slate-300 transition-all cursor-pointer"
            >
              "{s}"
            </button>
          ))}
        </div>
      </form>
    </div>
  );
};
