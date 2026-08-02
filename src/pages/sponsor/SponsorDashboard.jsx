import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import { Loader } from '../../components/Loader';
import toast from 'react-hot-toast';
import { DollarSign, ShieldCheck, CheckCircle2, XCircle, Calendar, MapPin, ArrowRight, Building, Handshake, TrendingUp } from 'lucide-react';

export const SponsorDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [sponsoredEvents, setSponsoredEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchRequests(), fetchSponsoredEvents()]).finally(() => setLoading(false));
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axiosInstance.get('/sponsor/requests');
      if (res.success) setRequests(res.data);
    } catch (err) { /* Handled */ }
  };

  const fetchSponsoredEvents = async () => {
    try {
      const res = await axiosInstance.get('/sponsor/sponsored-events');
      if (res.success) setSponsoredEvents(res.data);
    } catch (err) { /* Handled */ }
  };

  const handleRespond = async (requestId, action, eventId) => {
    try {
      const res = await axiosInstance.post(`/sponsor/requests/${requestId}/respond`, { action });
      if (res.success) {
        toast.success(res.message);
        if (action === 'accept') {
          navigate(`/donate/${eventId}`);
        } else {
          fetchRequests();
        }
      }
    } catch (err) { /* Handled */ }
  };

  if (loading) return <Loader label="Loading Sponsor Dashboard & Requests Inbox..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl font-black shadow-lg">
            {user?.avatarInitials || 'ES'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{user?.organizationName || 'EcoSolutions Ltd'}</h1>
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-0.5 rounded-full text-xs font-extrabold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Corporate Sponsor
              </span>
            </div>
            <p className="text-slate-500 text-sm mt-1">CSR Sponsorship Inbox & Impact Tracking</p>
          </div>
        </div>

        <div className="bg-[#FAF9F6] px-6 py-3.5 rounded-2xl border border-slate-200 text-right">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total CSR Funds Contributed</span>
          <span className="text-2xl font-black text-emerald-600">₹{(user?.totalDonated || 6420).toLocaleString()}</span>
        </div>
      </div>

      {/* SPONSORED EVENTS SECTION */}
      {sponsoredEvents.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <Handshake className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Your Sponsored Events ({sponsoredEvents.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {sponsoredEvents.map(({ requestId, requestedAmount, event }) => (
              <div key={requestId} className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-400"></div>
                
                <div className="mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {event?.category || 'Community'}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 mb-1 line-clamp-2">{event?.title}</h3>
                <p className="text-xs font-semibold text-slate-500 flex items-center gap-1 mb-3">
                  <Building className="w-3.5 h-3.5 text-rose-400" /> {event?.organizerName}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    {event?.dateTime ? new Date(event.dateTime).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'TBD'}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <TrendingUp className="w-3.5 h-3.5" />
                    ₹{(event?.totalFundsRaised || 0).toLocaleString()} raised
                  </div>
                </div>

                <Link
                  to={`/donate/${event?._id}`}
                  className="text-xs font-bold text-emerald-600 hover:text-emerald-800 flex items-center gap-1 transition-colors"
                >
                  View Donation Page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REQUESTS INBOX */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Incoming Sponsorship Proposals ({requests.length})
          </h2>
        </div>

        {requests.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl border border-slate-100">
            <DollarSign className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No pending proposals</h3>
            <p className="text-xs text-slate-500 mt-1">Organizers seeking sponsorship for community events will appear here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {requests.map((req) => {
              const event = req.eventId || {};
              const organizer = req.organizerId || {};
              const isAccepted = req.status === 'accepted';
              const isDeclined = req.status === 'declined';

              return (
                <div
                  key={req._id}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-2xl transition-all"
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                        {event.category || 'Environment'} Drive
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        Requested: ₹{(req.requestedAmount || 5000).toLocaleString()}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-900">{event.title || 'Beach Cleanup Drive'}</h3>

                    <p className="text-xs text-slate-600 font-semibold flex items-center gap-2">
                      <Building className="w-4 h-4 text-rose-500" />
                      <span>Host: {organizer.organizationName || organizer.name || 'Rotaract Club of SSN'}</span>
                      <span>({organizer.email})</span>
                    </p>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>

                    {req.aiReason && (
                      <div className="bg-[#FAF9F6] p-3 rounded-2xl border border-slate-200 text-xs text-slate-700 font-medium">
                        <span className="font-extrabold text-slate-900">AI Match Reason: </span>
                        {req.aiReason}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                    {isAccepted ? (
                      <div className="space-y-2 text-right">
                        <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Sponsorship Approved
                        </span>
                        <Link
                          to={`/donate/${event._id}`}
                          className="block text-xs font-bold text-emerald-600 hover:underline"
                        >
                          Proceed to Payment Checkout →
                        </Link>
                      </div>
                    ) : isDeclined ? (
                      <span className="px-4 py-1.5 rounded-full text-xs font-extrabold bg-slate-100 text-slate-600">
                        Proposal Declined
                      </span>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleRespond(req._id, 'accept', event._id)}
                          className="px-6 py-3 rounded-2xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" /> Accept & Donate
                        </button>
                        <button
                          onClick={() => handleRespond(req._id, 'decline', event._id)}
                          className="px-4 py-3 rounded-2xl text-xs font-bold text-slate-500 hover:text-slate-700"
                        >
                          Decline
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

    </div>
  );
};
