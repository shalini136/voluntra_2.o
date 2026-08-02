import React, { useState } from 'react';
import { MessageCircleQuestion, X, ChevronDown, ChevronUp } from 'lucide-react';

const FAQ_DATA = [
  {
    question: "How do I log volunteer hours?",
    answer: "Your hours are automatically logged when you check in and check out using the QR scanner at the event."
  },
  {
    question: "How are certificates generated?",
    answer: "Certificates are auto-generated upon successful event checkout and verified on our blockchain-ready ledger. You can view them in your Dashboard."
  },
  {
    question: "How does AI role matching work?",
    answer: "When you apply for an event, Claude AI analyzes your profile, skills, and past attendance to assign a fit score and suggest the best roles."
  },
  {
    question: "Can I join an organization?",
    answer: "Yes! Search for an organization in the 'Organization' tab on your dashboard and submit a join request. Once approved, you become a member."
  }
];

export const FAQWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-rose-600 transition-all hover:scale-110 z-50 group"
      >
        <MessageCircleQuestion className="w-6 h-6 group-hover:animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden flex flex-col">
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageCircleQuestion className="w-5 h-5 text-rose-500" />
          <h3 className="font-bold text-sm">Help & FAQ</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-4 max-h-96 overflow-y-auto space-y-3">
        {FAQ_DATA.map((faq, idx) => (
          <div key={idx} className="border border-slate-100 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full text-left p-3 flex items-center justify-between bg-[#FAF9F6] hover:bg-slate-50 transition-colors"
            >
              <span className="text-xs font-bold text-slate-800">{faq.question}</span>
              {openIndex === idx ? (
                <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>
            {openIndex === idx && (
              <div className="p-3 bg-white border-t border-slate-100">
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-slate-100 bg-[#FAF9F6] text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Static Support Mode</p>
      </div>
    </div>
  );
};
