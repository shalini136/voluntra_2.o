import React from 'react';
import { Award, ShieldCheck, Download, X, QrCode, Calendar, Clock, HeartHandshake } from 'lucide-react';

export const CertificateModal = ({ isOpen, onClose, certificate }) => {
  if (!isOpen || !certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl border border-slate-100 relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Printable Certificate Box */}
        <div id="printable-certificate" className="border-8 border-double border-rose-200 bg-[#FAF9F6] p-8 sm:p-10 rounded-2xl relative text-center shadow-inner overflow-hidden">
          
          {/* Subtle Watermark Logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
            <HeartHandshake className="w-96 h-96 text-rose-900" />
          </div>

          {/* Verification Badge */}
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 border border-emerald-300 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-6">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Civic Record ✓
          </div>

          {/* Header */}
          <div className="space-y-1 mb-6">
            <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-slate-900 font-serif uppercase">
              Certificate of Service
            </h2>
            <p className="text-xs font-bold text-rose-500 tracking-widest uppercase">
              Official Voluntra Civic Ledger Record
            </p>
          </div>

          <p className="text-sm font-serif italic text-slate-600 mb-2">This is proudly presented to</p>
          
          {/* Volunteer Name */}
          <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-slate-900 via-rose-900 to-amber-900 bg-clip-text text-transparent underline decoration-rose-400 decoration-2 underline-offset-8 mb-6">
            {certificate.volunteerName}
          </h1>

          <p className="text-sm text-slate-700 max-w-lg mx-auto leading-relaxed mb-6">
            For outstanding dedication, active civic participation, and completing <strong>{certificate.hours} Hours</strong> of verified service in the role of <span className="font-bold text-slate-900">{certificate.roleName}</span> for:
          </p>

          {/* Event Title */}
          <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs max-w-md mx-auto mb-8">
            <h3 className="text-lg font-extrabold text-slate-900">{certificate.eventTitle}</h3>
            <p className="text-xs text-slate-500 font-semibold mt-1">Organized by {certificate.organizerName}</p>
          </div>

          {/* Details & QR Code Footer */}
          <div className="grid grid-cols-2 gap-4 items-center border-t border-slate-200/80 pt-6 text-left">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Verification ID</p>
              <p className="text-xs font-mono font-bold text-rose-600">{certificate.certificateId}</p>
              
              <div className="mt-3 space-y-1 text-xs text-slate-500 font-medium">
                <p className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-rose-500" /> Issued: {new Date(certificate.issueDate || certificate.createdAt).toLocaleDateString()}
                </p>
                <p className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500" /> Service Hours: {certificate.hours} Hours
                </p>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-end">
              {certificate.qrDataUrl ? (
                <img src={certificate.qrDataUrl} alt="Verification QR" className="w-20 h-20 border border-slate-300 rounded-lg p-1 bg-white shadow-xs" />
              ) : (
                <div className="w-20 h-20 bg-slate-200 rounded-lg flex items-center justify-center text-slate-400">
                  <QrCode className="w-10 h-10" />
                </div>
              )}
              <span className="text-[9px] text-slate-400 font-mono mt-1">Scan to Verify Public Record</span>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-6 py-2.5 rounded-full text-sm font-bold gradient-btn shadow-md flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download / Print Certificate
          </button>
        </div>

      </div>
    </div>
  );
};
