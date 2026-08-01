import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import { RoleBadge } from '../../components/RoleBadge';
import { MapPreview } from '../../components/MapPreview';
import { QRScannerModal } from '../../components/QRScannerModal';
import { Loader } from '../../components/Loader';
import toast from 'react-hot-toast';
import { Calendar, MapPin, Users, ShieldCheck, MessageSquare, QrCode, CheckCircle2, Send, Clock, Sparkles, Award } from 'lucide-react';

export const EventDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [event, setEvent] = useState(null);
  const [applications, setApplications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [applyingRoleId, setApplyingRoleId] = useState(null);
  
  // Scanner modal state
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrType, setQrType] = useState('checkin');

  useEffect(() => {
    fetchEventDetails();
    fetchChatMessages();
    fetchMyApplication();
    const interval = setInterval(fetchChatMessages, 5000); // Polling for chat updates
    return () => clearInterval(interval);
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      const res = await axiosInstance.get(`/events/${id}`);
      if (res.success) {
        setEvent(res.data);
      }
    } catch (err) {
      // Handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const fetchMyApplication = async () => {
    if (!user) return;
    try {
      const res = await axiosInstance.get(`/applications/my/${id}`);
      if (res.success && res.data) {
        setApplications([res.data]);
      }
    } catch (err) {
      // Silent catch - volunteer may not have applied yet
    }
  };

  const fetchChatMessages = async () => {
    try {
      const res = await axiosInstance.get(`/chat/event/${id}`);
      if (res.success) {
        setMessages(res.data);
      }
    } catch (err) {
      // Silent catch for background chat polling
    }
  };

  const myApplication = applications.find(a => a.volunteerId?.toString() === user?.id?.toString() || a.volunteerId === user?.id) || null;
  const isAccepted = myApplication?.status === 'accepted';

  const handleApply = async (roleId, roleName) => {
    if (!user) {
      toast.error('Please log in as a volunteer to apply');
      return;
    }
    setApplyingRoleId(roleId);
    try {
      const res = await axiosInstance.post('/applications', {
        eventId: id,
        roleId
      });
      if (res.success) {
        toast.success(res.message);
        setApplications([...applications, res.data]);
        fetchEventDetails();
      }
    } catch (err) {
      // Handled by interceptor
    } finally {
      setApplyingRoleId(null);
    }
  };

  const handleConfirmPreEvent = async (response) => {
    if (!myApplication) return;
    try {
      const res = await axiosInstance.post(`/applications/${myApplication._id}/confirm`, { response });
      if (res.success) {
        toast.success(res.message);
        fetchEventDetails();
      }
    } catch (err) {
      // Handled
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    try {
      const res = await axiosInstance.post(`/chat/event/${id}`, { text: newMessage });
      if (res.success) {
        setMessages([...messages, res.data]);
        setNewMessage('');
      }
    } catch (err) {
      // Handled
    }
  };

  const handleQRVerify = async ({ qrToken, photo, location }) => {
    const endpoint = qrType === 'checkin' ? '/attendance/checkin' : '/attendance/checkout';
    const res = await axiosInstance.post(endpoint, {
      eventId: id,
      qrToken,
      photo,
      location
    });
    if (res.success) {
      toast.success(res.message);
      fetchEventDetails();
    }
  };

  if (loading) return <Loader label="Loading event & role requirements..." />;
  if (!event) return <div className="text-center py-20">Event not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* EVENT HERO BANNER */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100 space-y-6">
        
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-100">
              {event.category || 'Community Service'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              {event.title}
            </h1>
            <p className="text-sm font-semibold text-slate-500 flex items-center gap-1.5 mt-1">
              <ShieldCheck className="w-4 h-4 text-rose-500" />
              <span>Organized by {event.organizerName}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wide ${
              event.status === 'live' ? 'bg-emerald-100 text-emerald-800 animate-pulse' :
              event.status === 'published' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
            }`}>
              {event.status === 'live' ? '🟢 Live Event Window' : `Status: ${event.status}`}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-700 leading-relaxed text-base">
          {event.description}
        </p>

        {/* Live Attendance Scanner Trigger Bar */}
        {event.status === 'live' && (
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <QrCode className="w-5 h-5" /> Live Event Verification Scanner
              </h3>
              <p className="text-xs text-emerald-100 mt-0.5">
                Scan the session QR code posted in chat using your camera to check in or out.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => { setQrType('checkin'); setQrModalOpen(true); }}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl font-extrabold text-xs bg-white text-emerald-800 hover:bg-emerald-50 shadow-md"
              >
                Scan Check-In QR
              </button>
              <button
                onClick={() => { setQrType('checkout'); setQrModalOpen(true); }}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl font-extrabold text-xs bg-emerald-900 text-white hover:bg-emerald-950 shadow-md"
              >
                Scan Check-Out QR
              </button>
            </div>
          </div>
        )}

      </div>


      {/* GRID: Roles & Pre-event prompt (Left) + Map & Chat (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Roles list */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
            <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
              <Users className="w-5 h-5 text-rose-500" /> Available Volunteer Roles
            </h3>

            <div className="space-y-4">
              {(event.roles || []).map((role) => {
                const remaining = Math.max(0, role.requiredHeadcount - (role.filledHeadcount || 0));
                const appliedThisRole = myApplication && myApplication.roleId?.toString() === role._id?.toString();

                return (
                  <div
                    key={role._id}
                    className={`p-6 rounded-2xl border transition-all ${
                      appliedThisRole
                        ? 'bg-rose-50/50 border-rose-300 shadow-md'
                        : 'bg-[#FAF9F6] border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                      <div>
                        <h4 className="text-lg font-extrabold text-slate-900">{role.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{role.description || 'On-ground volunteer execution.'}</p>
                      </div>
                      <RoleBadge role={role} />
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 mt-3">
                      <span className="text-xs font-bold text-slate-500">
                        Target: {role.requiredHeadcount} volunteers ({role.filledHeadcount || 0} filled)
                      </span>

                      {appliedThisRole ? (
                        <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 ${
                          myApplication.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          <CheckCircle2 className="w-4 h-4" />
                          Application Status: {myApplication.status.toUpperCase()}
                        </span>
                      ) : (
                        <button
                          onClick={() => handleApply(role._id, role.name)}
                          disabled={remaining === 0 || applyingRoleId === role._id}
                          className="px-5 py-2 rounded-full text-xs font-bold gradient-btn shadow-md disabled:opacity-50"
                        >
                          {applyingRoleId === role._id ? 'Submitting...' : remaining === 0 ? 'Role Filled' : 'Apply for Role'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pre-Event Attendance Confirmation Prompt */}
          {isAccepted && (
            <div className="bg-amber-50 rounded-3xl p-6 border border-amber-200 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-amber-800 font-bold">
                <Sparkles className="w-5 h-5 text-amber-600" />
                <span>Pre-Event Attendance Confirmation</span>
              </div>
              <p className="text-xs text-amber-900 leading-relaxed">
                You are accepted for this event! Are you still confirmed to attend on the event date?
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => handleConfirmPreEvent('yes')}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs"
                >
                  Yes, I'm Coming! ✓
                </button>
                <button
                  onClick={() => handleConfirmPreEvent('no')}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-rose-100 text-rose-700 hover:bg-rose-200 border border-rose-300"
                >
                  Can't Make It (Pass to Waitlist)
                </button>
              </div>
            </div>
          )}

        </div>


        {/* Right Column: Map Preview & Live Chat */}
        <div className="space-y-6">
          
          {/* Location Map */}
          <MapPreview location={event.location} />

          {/* Live Group Chat Box */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4 flex flex-col h-96">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="font-extrabold text-slate-900 flex items-center gap-2 text-sm">
                <MessageSquare className="w-4 h-4 text-rose-500" /> Live Event Group Chat
              </h4>
              <span className="text-[10px] font-bold bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full border border-rose-100">
                {messages.length} msgs
              </span>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 text-xs">
              {messages.length === 0 ? (
                <p className="text-slate-400 text-center py-10 italic">No messages yet. Chat unlocks for accepted volunteers.</p>
              ) : (
                messages.map((m) => (
                  <div
                    key={m._id}
                    className={`p-3 rounded-2xl text-xs ${
                      m.senderRole === 'system'
                        ? 'bg-amber-50 border border-amber-200 font-semibold text-amber-900'
                        : m.senderRole === 'organizer'
                        ? 'bg-rose-50/80 border border-rose-100 font-medium'
                        : 'bg-[#FAF9F6] border border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold mb-1">
                      <span className={m.senderRole === 'organizer' ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                        {m.senderName} ({m.senderRole})
                      </span>
                      <span>{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="text-slate-800 leading-relaxed">{m.text}</p>
                    {m.qrToken && (
                      <div className="mt-2 p-2 bg-white rounded-xl border border-amber-300 font-mono text-[10px] text-rose-600 break-all select-all font-bold">
                        QR Token: {m.qrToken}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-slate-100">
              <input
                type="text"
                placeholder={user ? "Type a message..." : "Log in to chat"}
                disabled={!user}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 bg-[#FAF9F6]"
              />
              <button
                type="submit"
                disabled={!user || !newMessage.trim()}
                className="p-2 rounded-xl gradient-btn shadow-xs disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>

      {/* QR Scanner Modal */}
      <QRScannerModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        onConfirm={handleQRVerify}
        type={qrType}
        eventTitle={event.title}
      />

    </div>
  );
};
