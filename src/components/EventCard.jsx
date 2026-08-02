import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

export const EventCard = ({ event, isOrganizer = false }) => {
  const openRolesCount = (event.roles || []).filter(r => r.filledHeadcount < r.requiredHeadcount).length;
  const totalSpotsLeft = (event.roles || []).reduce((acc, r) => acc + Math.max(0, r.requiredHeadcount - (r.filledHeadcount || 0)), 0);

  const formattedDate = event.dateTime
    ? new Date(event.dateTime).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    : 'Upcoming';

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-100 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            {event.category || 'Community'}
          </span>
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wide ${
            event.status === 'live' ? 'bg-emerald-100 text-emerald-700 animate-pulse' :
            event.status === 'published' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
            'bg-slate-100 text-slate-600'
          }`}>
            {event.status === 'live' ? '🟢 Live Now' : event.status}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-rose-600 transition-colors line-clamp-1 mb-2">
          {event.title}
        </h3>

        {/* Organizer */}
        <p className="text-xs font-semibold text-slate-500 mb-4 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-rose-500" />
          <span>Hosted by {event.organizationName || event.organizerName || 'Verified Organizer'}</span>
        </p>

        {/* Description snippet */}
        <p className="text-sm text-slate-600 line-clamp-2 mb-5 leading-relaxed">
          {event.description}
        </p>

        {/* Details Grid */}
        <div className="space-y-2 text-xs font-medium text-slate-600 mb-6 bg-[#FAF9F6] p-3.5 rounded-xl border border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-rose-500 shrink-0" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 line-clamp-1">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{event.location?.address || 'Chennai, India'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{totalSpotsLeft} open spots across {event.roles?.length || 0} roles</span>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-700">
          {event.totalFundsRaised ? `₹${event.totalFundsRaised.toLocaleString()} Raised` : 'Free Entry'}
        </span>

        {isOrganizer ? (
          <Link
            to={`/organizer/events/${event._id}/manage`}
            className="px-4 py-2 rounded-full text-xs font-bold bg-slate-900 text-white hover:bg-rose-600 transition-colors flex items-center gap-1.5 shadow-md"
          >
            Manage Event <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : (
          <Link
            to={`/volunteer/events/${event._id}`}
            className="px-4 py-2 rounded-full text-xs font-bold gradient-btn flex items-center gap-1.5 shadow-md"
          >
            View & Apply <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
};
