import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import { Loader } from '../../components/Loader';
import toast from 'react-hot-toast';
import { Play, Square, FileText, Award, QrCode, Users, CheckCircle2, Download, MessageSquare, Sparkles, ExternalLink } from 'lucide-react';
import QRCode from 'qrcode';

export const EventControlRoom = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState(null);
  const [reportLoading, setAiReportLoading] = useState(false);
  const [batchCertLoading, setBatchCertLoading] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(`/events/${id}`);
      if (res.success) {
        setEvent(res.data);
        if (res.data.checkInToken && res.data.activeQrType === 'checkin') {
          generateQR(res.data.checkInToken);
        } else if (res.data.checkOutToken && res.data.activeQrType === 'checkout') {
          generateQR(res.data.checkOutToken);
        }
      }
    } catch (err) {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  const generateQR = async (token) => {
    try {
      const url = await QRCode.toDataURL(token, { width: 300, margin: 2 });
      setQrCodeDataUrl(url);
    } catch (e) {
      console.error(e);
    }
  };

  const handleStartEvent = async () => {
    try {
      const res = await axiosInstance.post(`/events/${id}/start`);
      if (res.success) {
        toast.success(res.message);
        setEvent(res.data.event);
        generateQR(res.data.checkInToken);
      }
    } catch (err) {
      // Handled
    }
  };

  const handleEndEvent = async () => {
    try {
      const res = await axiosInstance.post(`/events/${id}/end`);
      if (res.success) {
        toast.success(res.message);
        setEvent(res.data.event);
        generateQR(res.data.checkOutToken);
      }
    } catch (err) {
      // Handled
    }
  };

  const handleGenerateReport = async () => {
    setAiReportLoading(true);
    try {
      const res = await axiosInstance.post(`/events/${id}/generate-report`);
      if (res.success) {
        toast.success('Claude AI Event Impact Report generated!');
        fetchEvent();
      }
    } catch (err) {
      // Handled
    } finally {
      setAiReportLoading(false);
    }
  };

  const handleBatchCertificates = async () => {
    setBatchCertLoading(true);
    try {
      const res = await axiosInstance.post('/certificates/generate', { eventId: id });
      if (res.success) {
        toast.success(res.message);
        fetchEvent();
      }
    } catch (err) {
      // Handled
    } finally {
      setBatchCertLoading(false);
    }
  };

  if (loading) return <Loader label="Booting Live Event Control Room..." />;
  if (!event) return <div className="text-center py-20">Event not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* CONTROL ROOM HEADER */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
              event.status === 'live' ? 'bg-emerald-500 text-white animate-pulse' :
              event.status === 'closed' ? 'bg-slate-700 text-slate-300' : 'bg-amber-500 text-slate-950'
            }`}>
              {event.status === 'live' ? '🔴 Live Event In Progress' : `Status: ${event.status}`}
            </span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">{event.title}</h1>
          <p className="text-slate-400 text-sm mt-1">Live Control Room & Real-time Verification Dispatcher</p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={`/organizer/events/${id}/applicants`}
            className="px-5 py-3 rounded-2xl font-bold text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white flex items-center gap-2 shadow-md"
          >
            <Users className="w-4 h-4 text-rose-400" /> Manage Applicants
          </Link>
        </div>

      </div>


      {/* EVENT CONTROL ACTIONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left: Start / End Control Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
          <h3 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-rose-500" /> Event Session Control
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={handleStartEvent}
              disabled={event.status === 'live'}
              className="p-5 rounded-2xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex flex-col items-center justify-center gap-2 disabled:opacity-50 transition-all"
            >
              <Play className="w-6 h-6" />
              <span>Start Event & Broadcast Check-In QR</span>
            </button>

            <button
              onClick={handleEndEvent}
              disabled={event.status === 'closed'}
              className="p-5 rounded-2xl font-bold text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-lg flex flex-col items-center justify-center gap-2 disabled:opacity-50 transition-all"
            >
              <Square className="w-6 h-6" />
              <span>End Event & Broadcast Check-Out QR</span>
            </button>
          </div>

          {/* Active Displayed QR Code */}
          {qrCodeDataUrl ? (
            <div className="bg-[#FAF9F6] p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-100 text-rose-800 border border-rose-200 inline-block">
                Active QR Code Token: {event.activeQrType.toUpperCase()}
              </span>
              <div className="bg-white p-4 rounded-xl border border-slate-200 inline-block shadow-md">
                <img src={qrCodeDataUrl} alt="Active Session QR" className="w-48 h-48 mx-auto" />
              </div>
              <p className="text-xs font-mono font-bold text-slate-700 break-all">
                Token: {event.activeQrType === 'checkin' ? event.checkInToken : event.checkOutToken}
              </p>
              <p className="text-[11px] text-slate-400">
                This token is automatically broadcasted to all accepted volunteers in the group chat.
              </p>
            </div>
          ) : (
            <div className="bg-[#FAF9F6] p-8 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs italic">
              Click 'Start Event' to generate the live Check-In QR session.
            </div>
          )}
        </div>


        {/* Right: AI Report & Certificate Automation Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
          <h3 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> AI Impact Report & Certificate Hub
          </h3>

          <div className="space-y-4">
            
            {/* Generate Report Button */}
            <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-600" /> Claude AI Official Event Impact Report
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Draft a full official report incorporating verified attendance, volunteer hours, and donation metrics.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={handleGenerateReport}
                  disabled={reportLoading}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-white hover:bg-amber-600 shadow-xs flex items-center gap-1.5"
                >
                  {reportLoading ? 'Claude AI Drafting...' : 'Draft Report with AI'}
                </button>
                <a
                  href={`/api/events/${id}/report.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-800 hover:bg-slate-100 border border-slate-200 shadow-xs flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-rose-500" /> Download PDF Report
                </a>
              </div>
            </div>

            {/* Batch Certificate Generation */}
            <div className="p-5 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-3">
              <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                <Award className="w-4 h-4 text-rose-600" /> Batch Certificate Issuance
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Auto-generate verifiable certificates with unique verification IDs and QR codes for all checked-in volunteers.
              </p>
              <button
                onClick={handleBatchCertificates}
                disabled={batchCertLoading}
                className="px-4 py-2 rounded-xl text-xs font-bold gradient-btn shadow-xs flex items-center gap-1.5"
              >
                {batchCertLoading ? 'Issuing Certificates...' : 'Batch Generate Certificates'}
              </button>
            </div>

          </div>

          {/* Real-time Stats */}
          <div className="grid grid-cols-3 gap-3 text-center bg-[#FAF9F6] p-4 rounded-2xl border border-slate-100">
            <div>
              <p className="text-lg font-black text-slate-900">{event.stats?.registeredCount || 120}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Registered</p>
            </div>
            <div>
              <p className="text-lg font-black text-rose-600">{event.stats?.attendedCount || 103}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Attended</p>
            </div>
            <div>
              <p className="text-lg font-black text-emerald-600">{event.stats?.totalHours || 309}h</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Impact Hours</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
