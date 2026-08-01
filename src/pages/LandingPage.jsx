import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, Sparkles, Users, Award, DollarSign, ArrowRight, CheckCircle2, QrCode, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage = () => {
  return (
    <div className="space-y-24 pb-16 overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28">
        
        {/* Animated Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-10 left-1/4 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">
          
          {/* Top Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-800 mb-8"
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
            <span>AI-POWERED CIVIC ENGAGEMENT LEDGER</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-none mb-6"
          >
            Real service.{' '}
            <span className="bg-gradient-to-r from-[#F2547A] to-[#F59E0B] bg-clip-text text-transparent">
              Verified impact.
            </span>
            <br />
            Recorded forever.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            Voluntra connects volunteers, community organizers, and CSR sponsors. Featuring Claude AI role matching, webcam & GPS check-in verification, live event control rooms, and verifiable digital certificates.
          </motion.p>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-slate-200 shadow-xl max-w-3xl mx-auto"
          >
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-rose-600">103+</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-0.5">Verified Volunteers</p>
            </div>
            <div className="w-px h-10 bg-slate-200 hidden sm:block"></div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-amber-500">309+</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-0.5">Service Hours Logged</p>
            </div>
            <div className="w-px h-10 bg-slate-200 hidden sm:block"></div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">₹6,420</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-0.5">Event Funds Raised</p>
            </div>
          </motion.div>

        </div>
      </section>


      {/* THREE USER ROLE CTA CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Choose Your Portal</h2>
          <p className="text-sm text-slate-500 mt-2">Select your role to access your dedicated dashboard & AI tools</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Volunteer */}
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">I'm a Volunteer</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Discover high-impact events, get matched to open roles by Claude AI, verify attendance via webcam & QR scanner, and earn public certificates.
              </p>
            </div>
            <Link
              to="/volunteer/login"
              className="w-full py-3.5 rounded-2xl font-bold text-sm gradient-btn shadow-lg flex items-center justify-center gap-2"
            >
              Volunteer Portal <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Card 2: Organizer */}
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">I'm an Organizer</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Draft events with AI, parse uploaded flyer brochures, rank candidate fit scores, operate live QR control rooms, and download PDF impact reports.
              </p>
            </div>
            <Link
              to="/organizer/login"
              className="w-full py-3.5 rounded-2xl font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Organizer Hub <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Card 3: Sponsor */}
          <motion.div
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <DollarSign className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">I'm a Sponsor</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                Fund verified civic causes, review incoming sponsorship requests with AI beneficiary summaries, and track exact donation impact.
              </p>
            </div>
            <Link
              to="/sponsor/login"
              className="w-full py-3.5 rounded-2xl font-bold text-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Sponsor Platform <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

        </div>
      </section>


      {/* HOW IT WORKS / PLATFORM FEATURES */}
      <section className="bg-white py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">End-to-End Civic Integrity Engine</h2>
            <p className="text-slate-500 text-base mt-3">From flyer upload to verified certificate issuing in 4 seamless steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center font-extrabold text-lg">1</div>
              <h4 className="text-lg font-bold text-slate-900">Brochure & AI Draft</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Upload any flyer image or prompt. Claude AI extracts title, roles, schedules, and suggested sponsors automatically.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-extrabold text-lg">2</div>
              <h4 className="text-lg font-bold text-slate-900">AI Role Match & Ranking</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Volunteers apply for specific roles. AI evaluates candidate skills and past attendance to produce match fit scores.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-extrabold text-lg">3</div>
              <h4 className="text-lg font-bold text-slate-900">Webcam & GPS Check-In</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                During live events, volunteers scan session QR codes while capturing face photo snapshots and GPS coordinates.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-extrabold text-lg">4</div>
              <h4 className="text-lg font-bold text-slate-900">Verifiable Certificates</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Upon check-out, tamper-proof digital certificates with unique verification IDs and QR codes are issued automatically.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
