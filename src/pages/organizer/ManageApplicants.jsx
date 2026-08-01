import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import { Loader } from '../../components/Loader';
import toast from 'react-hot-toast';
import { Users, Sparkles, CheckCircle2, XCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

export const ManageApplicants = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [evtRes, appRes] = await Promise.all([
        axiosInstance.get(`/events/${id}`),
        axiosInstance.get(`/applications/event/${id}`)
      ]);
      if (evtRes.success) setEvent(evtRes.data);
      if (appRes.success) setApplications(appRes.data);
    } catch (err) {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (appId) => {
    try {
      const res = await axiosInstance.post(`/applications/${appId}/accept`);
      if (res.success) {
        toast.success('Applicant accepted!');
        fetchData();
      }
    } catch (err) {
      // Handled
    }
  };

  const handleReject = async (appId) => {
    try {
      const res = await axiosInstance.post(`/applications/${appId}/reject`);
      if (res.success) {
        toast.success('Applicant rejected.');
        fetchData();
      }
    } catch (err) {
      // Handled
    }
  };

  if (loading) return <Loader label="Evaluating candidate fit scores with Claude AI..." isAI={true} />;
  if (!event) return <div className="text-center py-20">Event not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Header Bar */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link to={`/organizer/events/${id}/manage`} className="text-xs font-bold text-rose-600 flex items-center gap-1 mb-2 hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to Event Control Room
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Users className="w-8 h-8 text-rose-500" /> Applicant AI Match Review
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Event: <span className="font-bold text-slate-800">{event.title}</span> ({applications.length} Applicants Total)
          </p>
        </div>
      </div>

      {/* APPLICANT CARDS GRID */}
      {applications.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center shadow-xl border border-slate-100">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800">No applicants yet</h3>
          <p className="text-xs text-slate-500 mt-1">Applications from interested volunteers will appear here automatically.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const vol = app.volunteerId || {};
            const isAccepted = app.status === 'accepted';
            const isRejected = app.status === 'rejected';

            return (
              <div
                key={app._id}
                className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-2xl transition-all"
              >
                {/* Volunteer Details */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center text-lg font-black shrink-0 shadow-md">
                    {vol.avatarInitials || vol.name?.substring(0, 2).toUpperCase() || 'VO'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-extrabold text-slate-900">{vol.name || 'Volunteer Applicant'}</h3>
                      <span className="bg-rose-50 text-rose-600 border border-rose-100 px-2.5 py-0.5 rounded-full text-xs font-bold">
                        Applied Role: {app.roleName}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {vol.email} • {vol.phone || 'Verified Phone'} • {vol.totalHours || 0} Total Service Hours Logged
                    </p>

                    {/* AI Fit Score Badge & Reasoning */}
                    <div className="mt-3 bg-[#FAF9F6] p-3 rounded-2xl border border-slate-200 flex items-start gap-2 max-w-xl">
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-extrabold text-slate-900">
                          Claude AI Match Fit Score: <span className="text-rose-600 font-black">{app.fitScore}%</span> —{' '}
                        </span>
                        <span className="text-slate-600 font-medium">{app.fitReasoning}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                  
                  {isAccepted ? (
                    <div className="text-right">
                      <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Accepted
                      </span>
                      {app.preEventConfirmed && (
                        <p className="text-[10px] font-bold text-slate-500 mt-1">
                          Attendance Response: <span className="uppercase text-emerald-600">{app.preEventConfirmed}</span>
                        </p>
                      )}
                    </div>
                  ) : isRejected ? (
                    <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" /> Rejected
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAccept(app._id)}
                        className="px-5 py-2.5 rounded-2xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Accept Candidate
                      </button>
                      <button
                        onClick={() => handleReject(app._id)}
                        className="px-4 py-2.5 rounded-2xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
