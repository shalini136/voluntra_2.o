import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, Sparkles, Users, Award, DollarSign, ArrowRight, CheckCircle2, QrCode, FileText, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const TRANSLATIONS = {
  en: {
    pill: 'AI-POWERED CIVIC ENGAGEMENT LEDGER',
    headlineStart: 'Real service.',
    headlineHighlight: 'Verified impact.',
    headlineEnd: 'Recorded forever.',
    subtitle: 'Voluntra connects volunteers, community organizers, and CSR sponsors. Featuring Claude AI role matching, webcam & GPS check-in verification, live event control rooms, and verifiable digital certificates.',
    statsVolunteers: 'Verified Volunteers',
    statsHours: 'Service Hours Logged',
    statsFunds: 'Event Funds Raised',
    choosePortal: 'Choose Your Portal',
    portalSubtitle: 'Select your role to access your dedicated dashboard & AI tools',
    volTitle: "I'm a Volunteer",
    volDesc: "Discover high-impact events, get matched to open roles by Claude AI, verify attendance via webcam & QR scanner, and earn public certificates.",
    volBtn: "Volunteer Portal",
    orgTitle: "I'm an Organizer",
    orgDesc: "Draft events with AI, parse uploaded flyer brochures, rank candidate fit scores, operate live QR control rooms, and download PDF impact reports.",
    orgBtn: "Organizer Hub",
    sponTitle: "I'm a Sponsor",
    sponDesc: "Fund verified civic causes, review incoming sponsorship requests with AI beneficiary summaries, and track exact donation impact.",
    sponBtn: "Sponsor Platform",
    engineTitle: "End-to-End Civic Integrity Engine",
    engineSubtitle: "From flyer upload to verified certificate issuing in 4 seamless steps",
    step1Title: "Brochure & AI Draft",
    step1Desc: "Upload any flyer image or prompt. Claude AI extracts title, roles, schedules, and suggested sponsors automatically.",
    step2Title: "AI Role Match & Ranking",
    step2Desc: "Volunteers apply for specific roles. AI evaluates candidate skills and past attendance to produce match fit scores.",
    step3Title: "Webcam & GPS Check-In",
    step3Desc: "During live events, volunteers scan session QR codes while capturing face photo snapshots and GPS coordinates.",
    step4Title: "Verifiable Certificates",
    step4Desc: "Upon check-out, tamper-proof digital certificates with unique verification IDs and QR codes are issued automatically.",
  },
  hi: {
    pill: 'एआई-संचालित नागरिक जुड़ाव लेजर',
    headlineStart: 'वास्तविक सेवा।',
    headlineHighlight: 'सत्यापित प्रभाव।',
    headlineEnd: 'हमेशा के लिए दर्ज।',
    subtitle: 'वोलुंट्रा स्वयंसेवकों, सामुदायिक आयोजकों और सीएसआर प्रायोजकों को जोड़ता है। इसमें क्लॉड एआई भूमिका मिलान, वेबकैम और जीपीएस चेक-इन सत्यापन आदि शामिल हैं।',
    statsVolunteers: 'सत्यापित स्वयंसेवक',
    statsHours: 'सेवा घंटे दर्ज',
    statsFunds: 'इवेंट फंड जुटाया गया',
    choosePortal: 'अपना पोर्टल चुनें',
    portalSubtitle: 'अपने डैशबोर्ड और एआई टूल तक पहुंचने के लिए अपनी भूमिका चुनें',
    volTitle: "मैं एक स्वयंसेवक हूँ",
    volDesc: "उच्च-प्रभाव वाले ईवेंट खोजें, एआई द्वारा भूमिकाएँ प्राप्त करें, उपस्थिति सत्यापित करें और सार्वजनिक प्रमाणपत्र अर्जित करें।",
    volBtn: "स्वयंसेवक पोर्टल",
    orgTitle: "मैं एक आयोजक हूँ",
    orgDesc: "एआई के साथ इवेंट ड्राफ्ट करें, फ़्लायर ब्रोशर अपलोड करें, क्यूआर कंट्रोल रूम संचालित करें और प्रभाव रिपोर्ट डाउनलोड करें।",
    orgBtn: "आयोजक हब",
    sponTitle: "मैं एक प्रायोजक हूँ",
    sponDesc: "सत्यापित नागरिक कारणों को निधि दें, प्रायोजन अनुरोधों की समीक्षा करें, और सटीक दान प्रभाव को ट्रैक करें।",
    sponBtn: "प्रायोजक मंच",
    engineTitle: "एंड-टू-एंड सिविक इंटीग्रिटी इंजन",
    engineSubtitle: "फ़्लायर अपलोड से लेकर 4 निर्बाध चरणों में प्रमाणपत्र जारी करने तक",
    step1Title: "ब्रोशर और एआई ड्राफ्ट",
    step1Desc: "कोई भी फ़्लायर छवि अपलोड करें। एआई शीर्षक, भूमिकाएं, कार्यक्रम और सुझाई गई प्रायोजकों को स्वचालित रूप से निकालता है।",
    step2Title: "एआई भूमिका मिलान",
    step2Desc: "स्वयंसेवक विशिष्ट भूमिकाओं के लिए आवेदन करते हैं। एआई कौशल का मूल्यांकन करता है।",
    step3Title: "वेबकैम और जीपीएस चेक-इन",
    step3Desc: "लाइव इवेंट के दौरान, स्वयंसेवक जीपीएस निर्देशांक कैप्चर करते हुए क्यूआर कोड स्कैन करते हैं।",
    step4Title: "सत्यापन योग्य प्रमाण पत्र",
    step4Desc: "चेक-आउट करने पर, अद्वितीय आईडी वाले डिजिटल प्रमाणपत्र स्वचालित रूप से जारी किए जाते हैं।",
  },
  ta: {
    pill: 'ஏஐ-இயங்கும் குடிமக்கள் ஈடுபாடு லெட்ஜர்',
    headlineStart: 'உண்மையான சேவை.',
    headlineHighlight: 'சரிபார்க்கப்பட்ட தாக்கம்.',
    headlineEnd: 'என்றென்றும் பதிவு செய்யப்பட்டது.',
    subtitle: 'தன்னார்வலர்கள், சமூக அமைப்பாளர்கள் மற்றும் ஸ்பான்சர்களை வோலுண்ட்ரா இணைக்கிறது. இது AI பங்கு பொருத்தம் மற்றும் டிஜிட்டல் சான்றிதழ்களைக் கொண்டுள்ளது.',
    statsVolunteers: 'சரிபார்க்கப்பட்ட தன்னார்வலர்கள்',
    statsHours: 'சேவை மணிநேரங்கள்',
    statsFunds: 'திரட்டப்பட்ட நிதி',
    choosePortal: 'உங்கள் போர்ட்டலைத் தேர்வுசெய்க',
    portalSubtitle: 'உங்கள் டாஷ்போர்டை அணுக உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்',
    volTitle: "நான் ஒரு தன்னார்வலர்",
    volDesc: "நிகழ்வுகளைக் கண்டறியவும், AI மூலம் பாத்திரங்களைப் பெறவும், வருகையை சரிபார்க்கவும், சான்றிதழ்களைப் பெறவும்.",
    volBtn: "தன்னார்வலர் போர்ட்டல்",
    orgTitle: "நான் ஒரு அமைப்பாளர்",
    orgDesc: "AI உடன் நிகழ்வுகளை உருவாக்கவும், ஃப்ளையர்களை பதிவேற்றவும், QR கட்டுப்பாட்டு அறைகளை இயக்கவும்.",
    orgBtn: "அமைப்பாளர் மையம்",
    sponTitle: "நான் ஒரு ஸ்பான்சர்",
    sponDesc: "நிகழ்வுகளுக்கு நிதியளிக்கவும், ஸ்பான்சர்ஷிப் கோரிக்கைகளை மதிப்பாய்வு செய்யவும்.",
    sponBtn: "ஸ்பான்சர் தளம்",
    engineTitle: "குடிமக்கள் நேர்மை இயந்திரம்",
    engineSubtitle: "ஃப்ளையர் பதிவேற்றம் முதல் சான்றிதழ் வழங்கும் வரை 4 படிகள்",
    step1Title: "ப்ரோசுர் & ஏஐ வரைவு",
    step1Desc: "எந்த படத்தையும் பதிவேற்றவும். AI தானாகவே விவரங்களை எடுக்கும்.",
    step2Title: "ஏஐ பங்கு பொருத்தம்",
    step2Desc: "தன்னார்வலர்கள் திறன்களின் அடிப்படையில் மதிப்பீடு செய்யப்படுகிறார்கள்.",
    step3Title: "ஜிபிஎஸ் செக்-இன்",
    step3Desc: "நிகழ்வுகளின் போது, தன்னார்வலர்கள் QR குறியீடுகளை ஸ்கேன் செய்கிறார்கள்.",
    step4Title: "டிஜிட்டல் சான்றிதழ்கள்",
    step4Desc: "நிகழ்வு முடிந்ததும், தனித்துவமான டிஜிட்டல் சான்றிதழ்கள் வழங்கப்படுகின்றன.",
  }
};

export const LandingPage = () => {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  return (
    <div className="space-y-24 pb-16 overflow-hidden relative">
      
      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
        <Globe className="w-4 h-4 text-slate-500" />
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी (Hindi)</option>
          <option value="ta">தமிழ் (Tamil)</option>
        </select>
      </div>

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
            <span>{t.pill}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            key={`headline-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-none mb-6"
          >
            {t.headlineStart}{' '}
            <span className="bg-gradient-to-r from-[#F2547A] to-[#F59E0B] bg-clip-text text-transparent">
              {t.headlineHighlight}
            </span>
            <br />
            {t.headlineEnd}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            key={`sub-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            {t.subtitle}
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
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-0.5">{t.statsVolunteers}</p>
            </div>
            <div className="w-px h-10 bg-slate-200 hidden sm:block"></div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-amber-500">309+</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-0.5">{t.statsHours}</p>
            </div>
            <div className="w-px h-10 bg-slate-200 hidden sm:block"></div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">₹6,420</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-0.5">{t.statsFunds}</p>
            </div>
          </motion.div>

        </div>
      </section>


      {/* THREE USER ROLE CTA CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{t.choosePortal}</h2>
          <p className="text-sm text-slate-500 mt-2">{t.portalSubtitle}</p>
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
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">{t.volTitle}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">{t.volDesc}</p>
            </div>
            <Link
              to="/volunteer/login"
              className="w-full py-3.5 rounded-2xl font-bold text-sm gradient-btn shadow-lg flex items-center justify-center gap-2"
            >
              {t.volBtn} <ArrowRight className="w-4 h-4" />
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
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">{t.orgTitle}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">{t.orgDesc}</p>
            </div>
            <Link
              to="/organizer/login"
              className="w-full py-3.5 rounded-2xl font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              {t.orgBtn} <ArrowRight className="w-4 h-4" />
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
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">{t.sponTitle}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">{t.sponDesc}</p>
            </div>
            <Link
              to="/sponsor/login"
              className="w-full py-3.5 rounded-2xl font-bold text-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              {t.sponBtn} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

        </div>
      </section>


      {/* HOW IT WORKS / PLATFORM FEATURES */}
      <section className="bg-white py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t.engineTitle}</h2>
            <p className="text-slate-500 text-base mt-3">{t.engineSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center font-extrabold text-lg">1</div>
              <h4 className="text-lg font-bold text-slate-900">{t.step1Title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{t.step1Desc}</p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-extrabold text-lg">2</div>
              <h4 className="text-lg font-bold text-slate-900">{t.step2Title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{t.step2Desc}</p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-extrabold text-lg">3</div>
              <h4 className="text-lg font-bold text-slate-900">{t.step3Title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{t.step3Desc}</p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-extrabold text-lg">4</div>
              <h4 className="text-lg font-bold text-slate-900">{t.step4Title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{t.step4Desc}</p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
