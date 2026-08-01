import React from 'react';
import { CheckCircle2, ShieldAlert, Users } from 'lucide-react';

export const RoleBadge = ({ role }) => {
  const isOpen = role.type === 'open';
  const remaining = Math.max(0, role.requiredHeadcount - (role.filledHeadcount || 0));

  return (
    <div className="flex items-center gap-2">
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 border ${
        isOpen
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-amber-50 text-amber-700 border-amber-200'
      }`}>
        {isOpen ? <CheckCircle2 className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
        {isOpen ? 'Auto-Accept' : 'Organizer Review Required'}
      </span>
      <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full flex items-center gap-1">
        <Users className="w-3.5 h-3.5 text-slate-400" />
        {remaining} of {role.requiredHeadcount} spots open
      </span>
    </div>
  );
};
