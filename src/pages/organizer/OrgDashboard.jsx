import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import { Loader } from '../../components/Loader';
import { Building2, Users, Calendar, Clock, DollarSign, Award, ChevronRight, Shield, Star } from 'lucide-react';

const ROLE_COLORS = {
  Admin: 'bg-rose-100 text-rose-700 border-rose-200',
  'Event Manager': 'bg-blue-100 text-blue-700 border-blue-200',
  'Volunteer Coordinator': 'bg-green-100 text-green-700 border-green-200',
  'Finance Lead': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Logistics Lead': 'bg-amber-100 text-amber-700 border-amber-200',
  'Media Lead': 'bg-purple-100 text-purple-700 border-purple-200',
  Member: 'bg-slate-100 text-slate-700 border-slate-200',
};

export const OrgDashboard = () => {
  const { user } = useContext(AuthContext);
  const [org, setOrg] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [myRole, setMyRole] = useState('Member');
  const [loading, setLoading] = useState(true);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [approving, setApproving] = useState(null);

  useEffect(() => {
    fetchMyOrg();
  }, []);

  const fetchMyOrg = async () => {
    try {
      const res = await axiosInstance.get('/organizations/mine');
      if (res.success && res.data) {
        setOrg(res.data);
        setMyRole(res.internalRole || 'Member');
        fetchDashboard(res.data._id);
        if (res.internalRole === 'Admin') fetchPendingRequests(res.data._id);
      }
    } catch (err) { /* Handled */ } finally { setLoading(false); }
  };

  const fetchDashboard = async (orgId) => {
    try {
      const res = await axiosInstance.get(`/organizations/${orgId}/dashboard`);
      if (res.success) setDashboard(res.data);
    } catch (err) { /* Handled */ }
  };

  const fetchPendingRequests = async (orgId) => {
    try {
      const res = await axiosInstance.get(`/organizations/${orgId}/join-requests`);
      if (res.success) setPendingRequests(res.data);
    } catch (err) { /* Handled */ }
  };

  const handleApprove = async (reqId) => {
    setApproving(reqId);
    try {
      const res = await axiosInstance.post(`/organizations/${org._id}/join-requests/${reqId}/approve`);
      if (res.success) {
        setPendingRequests(prev => prev.filter(r => r._id !== reqId));
        fetchDashboard(org._id);
      }
    } catch (err) { /* Handled */ } finally { setApproving(null); }
  };

  if (loading) return <Loader label="Loading Organization Dashboard..." />;
  if (!org) return (
    <div className="max-w-lg mx-auto py-20 px-4 text-center">
      <Building2 className="w-14 h-14 mx-auto text-slate-300 mb-4" />
      <h2 className="text-xl font-bold text-slate-800">No Organization Found</h2>
      <p className="text-slate-500 text-sm mt-2 mb-6">You aren't linked to any organization yet.</p>
      <Link to="/organizer/organization/setup" className="px-6 py-3 rounded-2xl gradient-btn font-bold text-sm shadow-md">
        Set Up Organization
      </Link>
    </div>
  );

  const { members = [], events = {}, stats = {}, sponsors = [] } = dashboard || {};
  const { upcoming = [], ongoing = [], completed = [] } = events;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">

      {/* Header */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#F2547A] to-[#F59E0B]"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center text-2xl font-black shadow-lg">
              {org.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{org.name}</h1>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${ROLE_COLORS[myRole] || ROLE_COLORS.Member}`}>
                  {myRole}
                </span>
              </div>
              <p className="text-slate-500 text-sm mt-1">{org.mission || org.category}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-center bg-[#FAF9F6] px-5 py-3 rounded-2xl border border-slate-200">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Events</p>
              <p className="text-2xl font-black text-slate-900">{stats.totalEvents || 0}</p>
            </div>
            <div className="text-center bg-[#FAF9F6] px-5 py-3 rounded-2xl border border-slate-200">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Volunteers</p>
              <p className="text-2xl font-black text-rose-600">{stats.totalVolunteers || 0}</p>
            </div>
            <div className="text-center bg-[#FAF9F6] px-5 py-3 rounded-2xl border border-slate-200">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hours</p>
              <p className="text-2xl font-black text-amber-600">{stats.totalHours || 0}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column: Members + Pending Requests */}
        <div className="lg:col-span-1 space-y-6">

          {/* Team Hierarchy */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2 mb-5">
              <Users className="w-5 h-5 text-rose-500" /> Team ({members.length})
            </h2>
            <div className="space-y-3">
              {members.map(m => (
                <div key={m._id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center text-xs font-bold">
                      {m.organizerId?.avatarInitials || '??'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{m.organizerId?.name}</p>
                      <p className="text-[10px] text-slate-400">{m.organizerId?.email}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-extrabold px-2 py-1 rounded-full border ${ROLE_COLORS[m.internalRole] || ROLE_COLORS.Member}`}>
                    {m.internalRole}
                  </span>
                </div>
              ))}
              {members.length === 0 && <p className="text-sm text-slate-400 text-center py-4">No members yet.</p>}
            </div>
          </div>

          {/* Pending Join Requests (Admin only) */}
          {myRole === 'Admin' && pendingRequests.length > 0 && (
            <div className="bg-amber-50 rounded-3xl p-6 border border-amber-200">
              <h2 className="text-base font-extrabold text-amber-800 mb-4">Pending Requests ({pendingRequests.length})</h2>
              <div className="space-y-3">
                {pendingRequests.map(req => (
                  <div key={req._id} className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-sm border border-amber-100">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{req.organizerId?.name}</p>
                      <p className="text-[10px] text-slate-400">{req.organizerId?.email}</p>
                    </div>
                    <button
                      onClick={() => handleApprove(req._id)}
                      disabled={approving === req._id}
                      className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      {approving === req._id ? '...' : 'Approve'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sponsors */}
          {sponsors.length > 0 && (
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <DollarSign className="w-5 h-5 text-emerald-500" /> Partners
              </h2>
              {sponsors.map(s => (
                <div key={s._id} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
                    {s.sponsorId?.avatarInitials || 'SP'}
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{s.sponsorId?.organizationName}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Events */}
        <div className="lg:col-span-2 space-y-6">

          {ongoing.length > 0 && (
            <div className="bg-rose-50 rounded-3xl p-6 border border-rose-200">
              <h2 className="text-lg font-extrabold text-rose-700 flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                Live Now ({ongoing.length})
              </h2>
              {ongoing.map(e => (
                <Link key={e._id} to={`/organizer/events/${e._id}/manage`}
                  className="block bg-white rounded-2xl p-4 border border-rose-100 shadow-sm hover:shadow-md transition-all mb-3 last:mb-0">
                  <p className="font-bold text-slate-900">{e.title}</p>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{new Date(e.dateTime).toLocaleDateString()}</p>
                </Link>
              ))}
            </div>
          )}

          {upcoming.length > 0 && (
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-amber-500" /> Upcoming ({upcoming.length})
              </h2>
              {upcoming.map(e => (
                <Link key={e._id} to={`/organizer/events/${e._id}/applicants`}
                  className="block bg-[#FAF9F6] rounded-2xl p-4 border border-slate-100 hover:shadow-md transition-all mb-3 last:mb-0">
                  <p className="font-bold text-slate-900">{e.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{new Date(e.dateTime).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</p>
                </Link>
              ))}
            </div>
          )}

          {completed.length > 0 && (
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-emerald-500" /> Completed ({completed.length})
              </h2>
              <div className="space-y-3">
                {completed.map(e => (
                  <div key={e._id} className="flex items-center justify-between bg-emerald-50/50 rounded-2xl px-4 py-3 border border-emerald-100">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{e.title}</p>
                      <p className="text-xs text-slate-500">{e.stats?.attendedCount || 0} volunteers · {e.stats?.totalHours || 0} hrs</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                      ₹{(e.totalFundsRaised || 0).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {upcoming.length === 0 && ongoing.length === 0 && completed.length === 0 && (
            <div className="bg-white rounded-3xl p-12 text-center shadow-xl border border-slate-100">
              <Calendar className="w-12 h-12 text-slate-200 mx-auto mb-3" />
              <p className="font-bold text-slate-700">No events yet.</p>
              <Link to="/organizer/events/new" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-rose-600 hover:text-rose-800">
                Create your first event <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
