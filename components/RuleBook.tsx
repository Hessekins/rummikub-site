import React from 'react';
import { RUMMIKUB_RULES } from '../constants';

export const RuleBook: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="flex border-b border-gray-200 bg-blue-50">
         <div className="w-full py-3 text-sm font-bold text-blue-600 text-center uppercase tracking-wide">
          Official Rules
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-0 bg-white">
          <div className="p-6 prose prose-sm max-w-none prose-blue">
            {/* Simple Markdown rendering replacement */}
            {RUMMIKUB_RULES.split('\n').map((line, i) => {
              if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-gray-900 mt-4 mb-2">{line.replace('# ', '')}</h1>;
              if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-gray-800 mt-6 mb-3">{line.replace('## ', '')}</h2>;
              if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-gray-700 mb-1">{line.replace('- ', '')}</li>;
              if (line.match(/^\d\./)) return <div key={i} className="ml-4 mb-2 font-medium text-gray-800">{line}</div>;
              return <p key={i} className="mb-2 text-gray-600">{line}</p>;
            })}
          </div>
      </div>
    </div>
  );
};