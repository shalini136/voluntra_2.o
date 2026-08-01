import React from 'react';
import { Trophy, Award, Clock, CheckCircle2 } from 'lucide-react';

export const LeaderboardRow = ({ row, isCurrentUser }) => {
  const rankColors = {
    1: 'bg-amber-100 text-amber-800 border-amber-300',
    2: 'bg-slate-200 text-slate-800 border-slate-300',
    3: 'bg-amber-800/10 text-amber-900 border-amber-700/20',
  };

  return (
    <tr
      className={`transition-colors border-b border-slate-100 ${
        isCurrentUser
          ? 'bg-rose-50/80 font-bold border-l-4 border-l-[#F2547A]'
          : 'hover:bg-slate-50/80'
      }`}
    >
      <td className="py-4 px-6 text-center whitespace-nowrap">
        <span
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-extrabold border ${
            rankColors[row.rank] || 'bg-slate-100 text-slate-700 border-slate-200'
          }`}
        >
          {row.rank <= 3 ? <Trophy className="w-4 h-4 text-amber-500" /> : `#${row.rank}`}
        </span>
      </td>
      <td className="py-4 px-6 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center text-xs font-extrabold shadow-xs">
            {row.avatarInitials || row.name?.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <p className={`text-sm font-bold ${isCurrentUser ? 'text-rose-700' : 'text-slate-900'}`}>
              {row.name} {isCurrentUser && <span className="text-[10px] bg-rose-200 text-rose-800 px-2 py-0.5 rounded-full ml-1.5 font-extrabold uppercase">You</span>}
            </p>
            <p className="text-xs text-slate-400">Verified Civic Volunteer</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-6 text-center whitespace-nowrap font-extrabold text-slate-800 text-sm">
        <div className="inline-flex items-center gap-1.5 bg-amber-50 px-3 py-1 rounded-full text-amber-700 border border-amber-200">
          <Clock className="w-3.5 h-3.5" />
          <span>{row.totalHours} hrs</span>
        </div>
      </td>
      <td className="py-4 px-6 text-center whitespace-nowrap font-bold text-slate-700 text-sm">
        <div className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>{row.eventsCompleted} events</span>
        </div>
      </td>
    </tr>
  );
};
