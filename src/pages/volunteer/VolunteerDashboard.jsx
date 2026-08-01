import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import { LeaderboardRow } from '../../components/LeaderboardRow';
import { CertificateModal } from '../../components/CertificateModal';
import { Loader } from '../../components/Loader';
import { Award, Trophy, Clock, CheckCircle2, QrCode, Calendar, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

export const VolunteerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (user?.id) {
      fetchDashboard();
    }
  }, [user]);

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(`/volunteer/dashboard/${user.id}`);
      if (res.success) {
        setDashboardData(res.data);
      }
    } catch (err) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader label="Loading Volunteer Leaderboard & Certificates..." />;
  }

  const profile = dashboardData?.profile || user;
  const rank = dashboardData?.rank || 1;
  const certificates = dashboardData?.certificates || [];
  const leaderboard = dashboardData?.leaderboard || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-rose-500/30">
            {profile.avatarInitials || profile.name?.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{profile.name}</h1>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-0.5 rounded-full text-xs font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified
              </span>
            </div>
            <p className="text-slate-400 text-sm mt-1">
              Member since {new Date(profile.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Current Rank & Stats */}
        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
          <div className="text-center pr-4 border-r border-white/10">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Rank</span>
            <span className="text-2xl font-black text-amber-400 flex items-center justify-center gap-1">
              <Trophy className="w-5 h-5 text-amber-400" /> #{rank}
            </span>
          </div>
          <div className="text-center px-4 border-r border-white/10">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Hours</span>
            <span className="text-2xl font-black text-rose-400">{profile.totalHours || 0}h</span>
          </div>
          <div className="text-center pl-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Events</span>
            <span className="text-2xl font-black text-emerald-400">{profile.eventsCompleted || 0}</span>
          </div>
        </div>

      </div>


      {/* GRID LAYOUT: Profile Summary (Left) + Leaderboard (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Profile Summary Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
          <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Award className="w-5 h-5 text-rose-500" /> Volunteer Profile Summary
          </h3>

          {/* Stats Breakdown */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-slate-100">
              <Clock className="w-5 h-5 text-rose-500 mx-auto mb-1" />
              <p className="text-xl font-extrabold text-slate-900">{profile.totalHours || 0}</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase mt-0.5">Total Hours</p>
            </div>
            <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-slate-100">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
              <p className="text-xl font-extrabold text-slate-900">{profile.eventsCompleted || 0}</p>
              <p className="text-[11px] font-bold text-slate-400 uppercase mt-0.5">Events Done</p>
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Verified Skills</label>
            <div className="flex flex-wrap gap-1.5">
              {(profile.skills && profile.skills.length > 0 ? profile.skills : ['Logistics', 'First Aid']).map((s, idx) => (
                <span key={idx} className="bg-rose-50 text-rose-600 border border-rose-100 px-3 py-1 rounded-full text-xs font-bold">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Civic Interests</label>
            <div className="flex flex-wrap gap-1.5">
              {(profile.interests && profile.interests.length > 0 ? profile.interests : ['Environment', 'Community']).map((i, idx) => (
                <span key={idx} className="bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold">
                  {i}
                </span>
              ))}
            </div>
          </div>

          {/* Browse CTA */}
          <Link
            to="/volunteer/events"
            className="w-full py-3.5 rounded-2xl font-bold text-sm gradient-btn shadow-md flex items-center justify-center gap-2 mt-4"
          >
            Browse Live Events <ArrowRight className="w-4 h-4" />
          </Link>
        </div>


        {/* Right Col: Leaderboard Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" /> Monthly Leaderboard Standings
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Rankings updated automatically upon event check-out</p>
            </div>
            <span className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-xs font-extrabold">
              Rank #{rank}
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAF9F6] text-[11px] font-extrabold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3 px-6 text-center">Rank</th>
                  <th className="py-3 px-6">Volunteer</th>
                  <th className="py-3 px-6 text-center">Impact Hours</th>
                  <th className="py-3 px-6 text-center">Completed</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((row) => (
                  <LeaderboardRow
                    key={row.id}
                    row={row}
                    isCurrentUser={row.id.toString() === profile._id?.toString() || row.name === profile.name}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>


      {/* CERTIFICATES GALLERY */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Award className="w-6 h-6 text-rose-500" /> Digital Certificates Gallery ({certificates.length})
            </h3>
            <p className="text-xs text-slate-500 mt-1">Blockchain-ready verifiable credentials logged to public ledger</p>
          </div>
        </div>

        {certificates.length === 0 ? (
          <div className="text-center py-12 bg-[#FAF9F6] rounded-2xl border border-slate-200">
            <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">No certificates earned yet</p>
            <p className="text-xs text-slate-500 mt-1">Complete your first event check-out to auto-generate a certificate!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert._id || cert.certificateId}
                onClick={() => setSelectedCert(cert)}
                className="bg-[#FAF9F6] rounded-2xl p-5 border border-slate-200 hover:border-rose-300 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-300">
                      Verified ✓
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 font-bold">{cert.certificateId}</span>
                  </div>

                  <h4 className="font-extrabold text-slate-900 group-hover:text-rose-600 transition-colors line-clamp-1">
                    {cert.eventTitle}
                  </h4>
                  <p className="text-xs text-slate-500 font-semibold mt-1">Role: {cert.roleName}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-rose-500" /> {cert.hours} Hours
                  </span>
                  <span className="font-bold text-rose-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    View Certificate →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>


      {/* CERTIFICATE DETAIL MODAL */}
      <CertificateModal
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
        certificate={selectedCert}
      />

    </div>
  );
};
