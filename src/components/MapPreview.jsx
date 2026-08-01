import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export const MapPreview = ({ location }) => {
  const address = typeof location === 'string' ? location : location?.address || 'Chennai, Tamil Nadu, India';
  const lat = location?.lat || 13.0827;
  const lng = location?.lng || 80.2707;

  // Google Maps embed URL with fallback
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-md space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
          <MapPin className="w-4 h-4 text-rose-500" />
          <span>Location & Venue</span>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100"
        >
          Open Maps <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Embedded Map Frame */}
      <div className="w-full h-44 rounded-xl overflow-hidden border border-slate-200 relative bg-slate-100">
        <iframe
          title="Event Location Map"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={mapEmbedUrl}
          className="w-full h-full filter contrast-105 opacity-90"
        ></iframe>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span className="font-medium truncate max-w-[240px]">{address}</span>
        <span className="font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded-md text-slate-600">
          GPS: {lat.toFixed(3)}, {lng.toFixed(3)}
        </span>
      </div>
    </div>
  );
};
