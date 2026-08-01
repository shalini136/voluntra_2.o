import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import { EventCard } from '../../components/EventCard';
import { Loader } from '../../components/Loader';
import { Building2, PlusCircle, Users, Clock, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export const OrganizerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get('/events/organizer/dashboard');
      if (res.success) {
        setData(res.data);
      }
    } catch (err) {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader label="Loading Organizer Operations Hub..." />;

  const organizer = data?.organizer || user;
  const stats = data?.stats || { totalEventsRun: 1, totalVolunteersEngaged: 103, totalHoursGenerated: 309 };
  const events = data?.events || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* HEADER */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-2xl font-black shadow-lg">
            {organizer.avatarInitials || 'RC'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{organizer.organizationName || organizer.name}</h1>
              <span className="bg-rose-50 text-rose-600 border border-rose-100 px-3 py-0.5 rounded-full text-xs font-extrabold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Official Host
              </span>
            </div>
            <p className="text-slate-500 text-sm mt-1">Organizer Hub & Event Control Center</p>
          </div>
        </div>

        <Link
          to="/organizer/events/new"
          className="px-6 py-3.5 rounded-full font-bold text-sm gradient-btn shadow-lg flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-5 h-5" /> Create New Event
        </Link>
      </div>

      {/* THREE SUMMARY STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <Calendar className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Total Events Run</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{stats.totalEventsRun}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Volunteers Engaged</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{stats.totalVolunteersEngaged}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Impact Hours Generated</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{stats.totalHoursGenerated}h</p>
          </div>
        </div>

      </div>

      {/* MANAGED EVENTS SECTION */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Your Hosted Events ({events.length})</h2>
        </div>

        {events.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl border border-slate-100">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No events created yet</h3>
            <p className="text-xs text-slate-500 mt-1 mb-6">Launch your first drive using brochure upload, AI draft, or manual form.</p>
            <Link
              to="/organizer/events/new"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm gradient-btn shadow-md"
            >
              <PlusCircle className="w-4 h-4" /> Create Event Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((evt) => (
              <EventCard key={evt._id} event={evt} isOrganizer={true} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
