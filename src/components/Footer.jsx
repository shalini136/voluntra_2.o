import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & About */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] flex items-center justify-center text-white shadow-md">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">Voluntra</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              AI-powered civic engagement platform for verified volunteer contributions, intelligent role matching, and tamper-proof digital certificates.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-full w-fit">
              <ShieldCheck className="w-4 h-4" />
              Verified Civic Service Ledger
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/volunteer/register" className="hover:text-rose-600 transition-colors">Volunteer Portal</Link>
              </li>
              <li>
                <Link to="/organizer/register" className="hover:text-rose-600 transition-colors">Organizer Hub</Link>
              </li>
              <li>
                <Link to="/sponsor" className="hover:text-rose-600 transition-colors">Sponsor Platform</Link>
              </li>
              <li>
                <Link to="/volunteer/events" className="hover:text-rose-600 transition-colors">Browse Live Events</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Features */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">AI & Verification</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                <span>Claude AI Candidate Matching</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                <span>Webcam & Geolocation Check-in</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Public Certificate Verification</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                <span>Automated PDF Impact Reports</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Support */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-slate-600">
                <Mail className="w-4 h-4 text-rose-500" />
                <span>support@voluntra.org</span>
              </li>
              <li className="flex items-center gap-2.5 text-slate-600">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>+91 (044) 2747 4800</span>
              </li>
              <li className="flex items-start gap-2.5 text-slate-600">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-1" />
                <span>Rotaract & Civic Tech Hub, SSN Campus, Old Mahabalipuram Rd, Chennai</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-100 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Voluntra. Real service. Verified impact. Recorded forever.</p>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <span className="hover:text-slate-600 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-600 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-600 cursor-pointer">Public Verification API</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
