import React from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

export const Loader = ({ label = 'Loading...', isAI = false }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4">
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-4 border-rose-100 border-t-rose-500 animate-spin flex items-center justify-center">
          {isAI && <Sparkles className="w-6 h-6 text-amber-500 animate-pulse" />}
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        {isAI && (
          <p className="text-xs text-rose-500 font-medium mt-1 animate-pulse">
            Powered by Claude 3.5 AI Engine
          </p>
        )}
      </div>
    </div>
  );
};
