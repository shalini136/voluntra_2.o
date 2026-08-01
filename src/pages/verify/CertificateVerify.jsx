import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import { Loader } from '../../components/Loader';
import { ShieldCheck, Award, Calendar, Clock, XCircle, Home, HeartHandshake, Download } from 'lucide-react';

export const CertificateVerify = () => {
  const { certificateId } = useParams();
  const [cert, setCert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    verifyRecord();
  }, [certificateId]);

  const verifyRecord = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await axiosInstance.get(`/certificates/verify/${certificateId}`);
      if (res.success && res.data) {
        setCert(res.data);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader label="Verifying certificate ID against public ledger..." />;

  if (error || !cert) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4">
        <div className="bg-white rounded-3xl p-8 sm:p-10 text-center shadow-2xl border border-rose-100 space-y-6">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <XCircle className="w-8 h-8" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-100 text-rose-800 border border-rose-200">
              Verification Failed
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-3">Certificate Not Found</h2>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed">
              The ID <code className="font-mono bg-slate-100 px-2 py-0.5 rounded-md font-bold text-rose-600">{certificateId}</code> does not match any official record in the Voluntra ledger.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm gradient-btn shadow-md"
          >
            <Home className="w-4 h-4" /> Return to Voluntra Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 space-y-8">
      
      {/* VERIFIED HEADER BADGE */}
      <div className="bg-emerald-500 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider bg-emerald-700/60 px-3 py-0.5 rounded-full">
              Official Verification ✓
            </span>
            <h2 className="text-xl font-black mt-1">Authentic Civic Certificate</h2>
            <p className="text-xs text-emerald-100 mt-0.5">Logged & Verified on Voluntra Public Service Ledger</p>
          </div>
        </div>
      </div>

      {/* CERTIFICATE DISPLAY BOX */}
      <div className="border-8 border-double border-rose-200 bg-white p-8 sm:p-12 rounded-3xl text-center shadow-2xl relative overflow-hidden">
        
        {/* Subtle Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
          <HeartHandshake className="w-96 h-96 text-rose-900" />
        </div>

        <div className="space-y-1 mb-6">
          <h1 className="text-3xl font-black text-slate-900 tracking-wider font-serif uppercase">
            Certificate of Service
          </h1>
          <p className="text-xs font-bold text-rose-500 tracking-widest uppercase">Verified Volunteer Record</p>
        </div>

        <p className="text-sm font-serif italic text-slate-500 mb-2">This certifies that</p>
        
        <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-slate-900 via-rose-900 to-amber-900 bg-clip-text text-transparent underline decoration-rose-400 decoration-2 underline-offset-8 mb-6">
          {cert.volunteerName}
        </h2>

        <p className="text-sm text-slate-700 max-w-md mx-auto leading-relaxed mb-6">
          Has completed <strong>{cert.hours} Hours</strong> of verified service in the role of <span className="font-bold text-slate-900">{cert.roleName}</span> for:
        </p>

        <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-slate-200 shadow-xs max-w-sm mx-auto mb-8">
          <h3 className="text-lg font-extrabold text-slate-900">{cert.eventTitle}</h3>
          <p className="text-xs text-slate-500 font-semibold mt-1">Organized by {cert.organizerName}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 items-center border-t border-slate-100 pt-6 text-left">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Verification ID</p>
            <p className="text-xs font-mono font-bold text-rose-600">{cert.certificateId}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Date Issued</p>
            <p className="text-xs font-bold text-slate-800">{new Date(cert.issueDate || cert.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

      </div>

      {/* Return to Home */}
      <div className="text-center">
        <Link to="/" className="text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors">
          ← Voluntra Public Civic Ledger Platform
        </Link>
      </div>

    </div>
  );
};
