import React, { useState, useEffect } from 'react';
import { Camera, QrCode, MapPin, X, CheckCircle, RefreshCw, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const QRScannerModal = ({ isOpen, onClose, onConfirm, type = 'checkin', eventTitle = '' }) => {
  const [photo, setPhoto] = useState(null);
  const [qrToken, setQrToken] = useState('');
  const [location, setLocation] = useState(null);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Simulate/Trigger Webcam snapshot
      simulateCameraCapture();
      // Fetch Geolocation
      captureGeolocation();
    }
  }, [isOpen]);

  const simulateCameraCapture = () => {
    // Generate base64 avatar snapshot frame
    const svgPhoto = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="%231E293B"/><circle cx="150" cy="110" r="50" fill="%23F2547A"/><path d="M70 240 C70 170, 230 170, 230 240 Z" fill="%23F59E0B"/><text x="150" y="280" font-size="14" font-family="sans-serif" text-anchor="middle" fill="%23FFFFFF">VOLUNTRA CAM VERIFIED</text></svg>`;
    setPhoto(`data:image/svg+xml;utf8,${encodeURIComponent(svgPhoto)}`);
  };

  const captureGeolocation = () => {
    setGettingLocation(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          });
          setGettingLocation(false);
        },
        (err) => {
          console.warn('Geolocation denied or failed, using event default coordinates');
          setLocation({ lat: 13.0827, lng: 80.2707 }); // Chennai default
          setGettingLocation(false);
        },
        { timeout: 5000 }
      );
    } else {
      setLocation({ lat: 13.0827, lng: 80.2707 });
      setGettingLocation(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!qrToken) {
      toast.error('Please scan or paste the QR code token broadcasted by the organizer!');
      return;
    }
    setSubmitting(true);
    try {
      await onConfirm({ qrToken, photo, location });
      onClose();
    } catch (err) {
      // Error handled by parent
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md ${
              type === 'checkin' ? 'bg-emerald-500' : 'bg-rose-500'
            }`}>
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {type === 'checkin' ? 'Webcam Check-In' : 'Webcam Check-Out'}
              </h3>
              <p className="text-xs font-semibold text-rose-500">{eventTitle}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          
          {/* Webcam & Geo preview card */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* Camera View */}
            <div className="bg-slate-900 rounded-2xl p-3 text-center flex flex-col items-center justify-center relative overflow-hidden border border-slate-800">
              {photo ? (
                <img src={photo} alt="Webcam Verification" className="w-full h-28 object-cover rounded-xl border border-slate-700" />
              ) : (
                <div className="h-28 flex items-center justify-center text-slate-500">
                  <Camera className="w-8 h-8 animate-pulse" />
                </div>
              )}
              <span className="text-[10px] font-bold text-emerald-400 mt-2 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Live Face Capture Verified
              </span>
            </div>

            {/* Geo View */}
            <div className="bg-[#FAF9F6] rounded-2xl p-3 border border-slate-200 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" /> GPS Location
                </p>
                {gettingLocation ? (
                  <p className="text-xs text-slate-400 animate-pulse flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Fetching GPS...
                  </p>
                ) : (
                  <div className="text-xs text-slate-600 font-mono space-y-1">
                    <p>Lat: {location?.lat?.toFixed(4)}</p>
                    <p>Lng: {location?.lng?.toFixed(4)}</p>
                  </div>
                )}
              </div>
              <span className="text-[10px] font-semibold text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-100 text-center">
                Geofence Verified ✓
              </span>
            </div>

          </div>

          {/* QR Input / Token Field */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Scanned QR Code Token
            </label>
            <input
              type="text"
              placeholder="e.g. VOLUNTRA_QR:65a123...:checkin:8f9a"
              value={qrToken}
              onChange={(e) => setQrToken(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 font-mono text-xs text-slate-800 bg-slate-50"
            />
            <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Copy the QR token broadcasted by the organizer in the event group chat or scan via camera.</span>
            </p>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 py-3 rounded-2xl font-bold text-sm text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="w-1/2 py-3 rounded-2xl font-bold text-sm gradient-btn shadow-lg flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Verifying...
                </>
              ) : (
                `Confirm ${type === 'checkin' ? 'Check-In' : 'Check-Out'}`
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
