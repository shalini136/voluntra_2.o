import React from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, ShieldCheck, Award, ArrowRight, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const SponsorLanding = () => {
  return (
    <div className="space-y-20 pb-16 overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold mb-8"
          >
            <DollarSign className="w-4 h-4 text-emerald-600" />
            <span>CSR & SPONSORSHIP VERIFICATION ENGINE</span>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
            Fund real,{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              verified impact.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
            Empower verified community drives with transparent CSR funding. Track every rupee against audited volunteer hours, webcam check-ins, and tangible civic results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/sponsor/register"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm bg-emerald-600 text-white hover:bg-emerald-700 shadow-xl flex items-center justify-center gap-2"
            >
              Become a Corporate Sponsor <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/sponsor/login"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm bg-white text-slate-800 hover:bg-slate-50 border border-slate-200 shadow-md flex items-center justify-center gap-2"
            >
              Sponsor Login
            </Link>
          </div>

        </div>
      </section>

      {/* BENEFIT CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Audited Service Ledger</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every sponsored event features GPS-validated volunteer check-ins and facial photo logs. Zero dummy metrics.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">AI Beneficiary Matching</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Claude AI matches your brand's CSR focus areas (Environment, Education, Health) to verified organizer proposals.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Brand Watermarking</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your organization logo & sponsorship seal are permanently watermarked onto all volunteer certificates issued.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
