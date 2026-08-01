import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import { Loader } from '../../components/Loader';
import toast from 'react-hot-toast';
import { Sparkles, Upload, FileText, PenTool, Plus, Trash2, ShieldCheck, DollarSign, Award, ArrowRight, CheckCircle2 } from 'lucide-react';

const CATEGORIES = ['Environment', 'Education', 'Social Service', 'Community', 'Health', 'Disaster Relief'];
const CERT_TEMPLATES = [
  { id: 'modern', name: 'Modern Civic', color: 'from-[#F2547A] to-[#F59E0B]' },
  { id: 'classic', name: 'Classic Gold', color: 'from-amber-600 to-yellow-500' },
  { id: 'gold', name: 'Emerald Impact', color: 'from-emerald-600 to-teal-500' }
];

export const CreateEvent = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('manual'); // 'brochure', 'ai', 'manual'
  const [aiPrompt, setAiPrompt] = useState('');
  const [brochureText, setBrochureText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dateTime: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 16),
    locationAddress: 'Kovalam Shore Road, ECR, Chennai',
    category: 'Environment',
    certTemplate: 'modern'
  });

  // Roles builder
  const [roles, setRoles] = useState([
    { name: 'Logistics Lead', description: 'Coordinate gear and equipment setup.', requiredHeadcount: 5, type: 'mandatory' },
    { name: 'General Volunteer', description: 'On-field drive execution.', requiredHeadcount: 20, type: 'open' }
  ]);

  // Sponsor Suggestions
  const [sponsors, setSponsors] = useState([]);
  const [sponsorsLoading, setSponsorsLoading] = useState(false);
  const [requestedSponsors, setRequestedSponsors] = useState([]);

  // AI Brochure Parsing Handler
  const handleParseBrochure = async () => {
    if (!brochureText.trim()) {
      toast.error('Please paste flyer or brochure text to extract');
      return;
    }
    setAiLoading(true);
    try {
      const res = await axiosInstance.post('/ai/parse-brochure', { brochureText });
      if (res.success && res.data) {
        const extracted = res.data;
        setFormData(prev => ({
          ...prev,
          title: extracted.title || prev.title,
          description: extracted.description || prev.description,
          dateTime: extracted.dateTime || prev.dateTime,
          locationAddress: extracted.location || prev.locationAddress,
          category: extracted.category || prev.category
        }));
        if (extracted.roles && extracted.roles.length > 0) {
          setRoles(extracted.roles);
        }
        toast.success('Brochure parsed with Claude AI! Form populated.');
        fetchSponsorSuggestions(extracted.category || formData.category, extracted.title || formData.title);
      }
    } catch (err) {
      // Handled
    } finally {
      setAiLoading(false);
    }
  };

  // AI Draft Event Description Handler
  const handleDraftEvent = async () => {
    if (!aiPrompt.trim()) {
      toast.error('Please enter a short prompt describing your drive');
      return;
    }
    setAiLoading(true);
    try {
      const res = await axiosInstance.post('/ai/draft-event', { prompt: aiPrompt });
      if (res.success && res.data) {
        const drafted = res.data;
        setFormData(prev => ({
          ...prev,
          title: drafted.title || prev.title,
          description: drafted.description || prev.description,
          category: drafted.category || prev.category
        }));
        if (drafted.suggestedRoles && drafted.suggestedRoles.length > 0) {
          setRoles(drafted.suggestedRoles);
        }
        toast.success('Event drafted by Claude AI!');
        fetchSponsorSuggestions(drafted.category || formData.category, drafted.title || formData.title);
      }
    } catch (err) {
      // Handled
    } finally {
      setAiLoading(false);
    }
  };

  // Fetch AI Sponsor Suggestions
  const fetchSponsorSuggestions = async (cat, title) => {
    setSponsorsLoading(true);
    try {
      const res = await axiosInstance.post('/ai/suggest-sponsors', { category: cat, title });
      if (res.success) {
        setSponsors(res.data);
      }
    } catch (err) {
      // Handled
    } finally {
      setSponsorsLoading(false);
    }
  };

  const addRole = () => {
    setRoles([...roles, { name: 'New Role', description: 'Role tasks description', requiredHeadcount: 5, type: 'open' }]);
  };

  const removeRole = (index) => {
    setRoles(roles.filter((_, i) => i !== index));
  };

  const updateRole = (index, field, value) => {
    const newRoles = [...roles];
    newRoles[index][field] = value;
    setRoles(newRoles);
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      toast.error('Please fill in title and description');
      return;
    }

    setSubmitting(true);
    try {
      // 1. Create Draft Event
      const createRes = await axiosInstance.post('/events', {
        title: formData.title,
        description: formData.description,
        dateTime: formData.dateTime,
        location: { address: formData.locationAddress },
        category: formData.category,
        roles,
        certTemplate: formData.certTemplate,
        status: 'published'
      });

      if (createRes.success) {
        toast.success('Event published successfully! Visible to volunteers.');
        navigate('/organizer/dashboard');
      }
    } catch (err) {
      // Handled
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-8">
      
      {/* Page Header */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-rose-500" /> Create & Publish Civic Event
        </h1>
        <p className="text-slate-500 text-sm mt-1">Choose an input mode or edit the master form directly</p>

        {/* THREE MODE CREATION TABS */}
        <div className="grid grid-cols-3 gap-3 mt-6 bg-[#FAF9F6] p-1.5 rounded-2xl border border-slate-200">
          <button
            type="button"
            onClick={() => setActiveTab('brochure')}
            className={`py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'brochure' ? 'bg-white text-rose-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-4 h-4" /> Upload Brochure
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ai')}
            className={`py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'ai' ? 'bg-white text-amber-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4" /> AI Draft Prompt
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('manual')}
            className={`py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'manual' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PenTool className="w-4 h-4" /> Manual Form
          </button>
        </div>
      </div>

      {/* MODE INPUT BOXES */}
      {activeTab === 'brochure' && (
        <div className="bg-rose-50/60 rounded-3xl p-6 border border-rose-200 shadow-md space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Upload className="w-5 h-5 text-rose-500" /> Upload / Paste Flyer Brochure Text
          </h3>
          <textarea
            rows="4"
            placeholder="Paste text extracted from flyer or event PDF (e.g. 'Beach Cleanup Drive 2026 at Kovalam. Need 10 logistics leads and 90 cleaners. Date: Sunday 7 AM...')"
            value={brochureText}
            onChange={(e) => setBrochureText(e.target.value)}
            className="w-full p-4 rounded-2xl border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-rose-500 bg-white"
          ></textarea>
          <button
            type="button"
            onClick={handleParseBrochure}
            disabled={aiLoading}
            className="px-6 py-3 rounded-2xl font-bold text-xs gradient-btn shadow-md flex items-center gap-2"
          >
            {aiLoading ? <Loader label="Claude AI Parsing Brochure..." isAI={true} /> : <>Parse with Claude AI <Sparkles className="w-4 h-4" /></>}
          </button>
        </div>
      )}

      {activeTab === 'ai' && (
        <div className="bg-amber-50/60 rounded-3xl p-6 border border-amber-200 shadow-md space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> AI Event Draft Assistant
          </h3>
          <input
            type="text"
            placeholder="e.g. Tree plantation drive for 100 volunteers along ECR highway on Sunday morning"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-amber-500 bg-white"
          />
          <button
            type="button"
            onClick={handleDraftEvent}
            disabled={aiLoading}
            className="px-6 py-3 rounded-2xl font-bold text-xs bg-amber-500 text-white hover:bg-amber-600 shadow-md flex items-center gap-2"
          >
            {aiLoading ? <Loader label="Claude AI Drafting Event..." isAI={true} /> : <>Generate Full Draft with AI <Sparkles className="w-4 h-4" /></>}
          </button>
        </div>
      )}

      {/* MASTER FORM */}
      <form onSubmit={handlePublish} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
        
        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Event Title</label>
          <input
            type="text"
            placeholder="Beach Cleanup Drive"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-base font-bold text-slate-900"
          />
        </div>

        {/* Category & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800 bg-[#FAF9F6]"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Date & Time</label>
            <input
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800 bg-[#FAF9F6]"
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Location Address</label>
          <input
            type="text"
            placeholder="Kovalam Shore Road, ECR, Chennai"
            value={formData.locationAddress}
            onChange={(e) => setFormData({ ...formData, locationAddress: e.target.value })}
            className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Event Description</label>
          <textarea
            rows="5"
            placeholder="Detailed description of objectives, safety guidelines, and schedule..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-4 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800 leading-relaxed"
          ></textarea>
        </div>


        {/* ROLES BUILDER */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-900">Volunteer Roles Builder</h3>
            <button
              type="button"
              onClick={addRole}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add Role
            </button>
          </div>

          <div className="space-y-4">
            {roles.map((r, idx) => (
              <div key={idx} className="bg-[#FAF9F6] p-5 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={r.name}
                    onChange={(e) => updateRole(idx, 'name', e.target.value)}
                    className="font-extrabold text-slate-900 text-sm bg-white px-3 py-1.5 rounded-xl border border-slate-200 flex-1"
                  />
                  <select
                    value={r.type}
                    onChange={(e) => updateRole(idx, 'type', e.target.value)}
                    className="text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="open">Open (Auto-Accept)</option>
                    <option value="mandatory">Mandatory Review</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => removeRole(idx)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-3">
                    <input
                      type="text"
                      placeholder="Role description"
                      value={r.description}
                      onChange={(e) => updateRole(idx, 'description', e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 bg-white"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder="Headcount"
                      value={r.requiredHeadcount}
                      onChange={(e) => updateRole(idx, 'requiredHeadcount', Number(e.target.value))}
                      className="w-full text-xs font-bold text-center px-3 py-2 rounded-xl border border-slate-200 bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* CERTIFICATE TEMPLATE SELECTOR */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            Certificate Design Template
          </label>
          <div className="grid grid-cols-3 gap-3">
            {CERT_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                type="button"
                onClick={() => setFormData({ ...formData, certTemplate: tmpl.id })}
                className={`p-4 rounded-2xl border text-center font-bold text-xs transition-all ${
                  formData.certTemplate === tmpl.id
                    ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className={`w-full h-3 rounded-full bg-gradient-to-r ${tmpl.color} mb-2`}></div>
                {tmpl.name}
              </button>
            ))}
          </div>
        </div>


        {/* AI SPONSOR SUGGESTIONS PANEL */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-600" /> AI Sponsor Matching Panel
            </h3>
            <button
              type="button"
              onClick={() => fetchSponsorSuggestions(formData.category, formData.title)}
              className="text-xs font-bold text-rose-600 hover:underline"
            >
              Refresh Suggestions
            </button>
          </div>

          {sponsorsLoading ? (
            <Loader label="Claude AI evaluating potential CSR sponsors..." isAI={true} />
          ) : sponsors.length === 0 ? (
            <p className="text-xs text-slate-400 italic">Click refresh to view recommended sponsors for this category.</p>
          ) : (
            <div className="space-y-2">
              {sponsors.map((sp) => {
                const requested = requestedSponsors.includes(sp.sponsorId);
                return (
                  <div key={sp.sponsorId} className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-extrabold text-slate-900">{sp.organizationName || 'EcoSolutions Ltd'}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{sp.reason}</p>
                    </div>
                    <button
                      type="button"
                      disabled={requested}
                      onClick={() => {
                        setRequestedSponsors([...requestedSponsors, sp.sponsorId]);
                        toast.success(`Sponsorship request sent to ${sp.organizationName || 'Sponsor'}!`);
                      }}
                      className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                        requested ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
                      }`}
                    >
                      {requested ? 'Request Sent ✓' : 'Send Sponsorship Request'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>


        {/* PUBLISH BUTTON */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-2xl font-bold text-sm gradient-btn shadow-lg flex items-center justify-center gap-2 mt-8"
        >
          {submitting ? 'Publishing Event...' : 'Publish Event to Volunteers'} <ArrowRight className="w-4 h-4" />
        </button>

      </form>

    </div>
  );
};
