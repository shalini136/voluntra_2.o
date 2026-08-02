import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { Building2, Users, Search, Plus, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const CATEGORIES = ['Environment', 'Education', 'Social Service', 'Community', 'Health', 'Disaster Relief'];

export const OrgSetup = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState(null); // 'create' | 'join'
  const [loading, setLoading] = useState(false);

  // Create form
  const [createForm, setCreateForm] = useState({ name: '', mission: '', category: 'Social Service' });

  // Join flow
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [joinedId, setJoinedId] = useState(null);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!createForm.name.trim()) { toast.error('Organization name is required'); return; }
    setLoading(true);
    try {
      const res = await axiosInstance.post('/organizations', createForm);
      if (res.success) {
        toast.success('Organization created! You are now Admin.');
        navigate('/organizer/organization');
      }
    } catch (err) { /* Handled */ } finally { setLoading(false); }
  };

  const handleSearch = async () => {
    if (!search.trim()) return;
    setSearching(true);
    try {
      const res = await axiosInstance.get(`/organizations?search=${encodeURIComponent(search)}`);
      if (res.success) setResults(res.data);
    } catch (err) { /* Handled */ } finally { setSearching(false); }
  };

  const handleJoinRequest = async (orgId) => {
    try {
      const res = await axiosInstance.post(`/organizations/${orgId}/join-request`);
      if (res.success) {
        toast.success(res.message);
        setJoinedId(orgId);
      }
    } catch (err) { /* Handled */ }
  };

  return (
    <div className="max-w-2xl mx-auto py-16 px-4 space-y-8">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center mx-auto shadow-lg mb-4">
          <Building2 className="w-9 h-9" />
        </div>
        <h1 className="text-3xl font-black text-slate-900">Welcome to Voluntra</h1>
        <p className="text-slate-500 text-sm mt-2">To get started, set up or join an organization. Events are hosted under organizations.</p>
      </div>

      {!mode && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => setMode('create')}
            className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">Create Organization</h2>
            <p className="text-sm text-slate-500 mt-1">Start a new organization and become its Admin.</p>
          </button>

          <button
            onClick={() => setMode('join')}
            className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">Join Organization</h2>
            <p className="text-sm text-slate-500 mt-1">Search for an existing org and send a join request.</p>
          </button>
        </div>
      )}

      {mode === 'create' && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setMode(null)} className="text-xs font-semibold text-slate-400 hover:text-slate-700">← Back</button>
            <h2 className="text-xl font-extrabold text-slate-900">Create Your Organization</h2>
          </div>
          <form onSubmit={handleCreate} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Organization Name *</label>
              <input
                type="text"
                value={createForm.name}
                onChange={e => setCreateForm({ ...createForm, name: e.target.value })}
                placeholder="Rotaract Club of SSN"
                className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Mission Statement</label>
              <textarea
                rows={3}
                value={createForm.mission}
                onChange={e => setCreateForm({ ...createForm, mission: e.target.value })}
                placeholder="Describe your organization's mission and civic goals..."
                className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Category</label>
              <select
                value={createForm.category}
                onChange={e => setCreateForm({ ...createForm, category: e.target.value })}
                className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm text-slate-800 bg-white"
              >
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl font-bold text-sm gradient-btn shadow-md flex items-center justify-center gap-2"
            >
              {loading ? 'Creating...' : <><Sparkles className="w-4 h-4" /> Create & Become Admin</>}
            </button>
          </form>
        </div>
      )}

      {mode === 'join' && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setMode(null)} className="text-xs font-semibold text-slate-400 hover:text-slate-700">← Back</button>
            <h2 className="text-xl font-extrabold text-slate-900">Find an Organization</h2>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Search by name..."
              className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm text-slate-900"
            />
            <button onClick={handleSearch} disabled={searching} className="px-5 py-3 rounded-2xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-700 flex items-center gap-2">
              <Search className="w-4 h-4" /> {searching ? '...' : 'Search'}
            </button>
          </div>

          {results.length > 0 && (
            <div className="space-y-3">
              {results.map(org => (
                <div key={org._id} className="flex items-center justify-between p-4 bg-[#FAF9F6] rounded-2xl border border-slate-200">
                  <div>
                    <p className="font-extrabold text-slate-900 text-sm">{org.name}</p>
                    <p className="text-xs text-slate-500">{org.category}</p>
                    {org.mission && <p className="text-xs text-slate-600 mt-1 line-clamp-1 italic">{org.mission}</p>}
                  </div>
                  {joinedId === org._id ? (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Request Sent
                    </span>
                  ) : (
                    <button
                      onClick={() => handleJoinRequest(org._id)}
                      className="text-xs font-bold px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-700 flex items-center gap-1.5"
                    >
                      Request to Join <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {results.length === 0 && search && !searching && (
            <p className="text-sm text-slate-500 text-center py-4">No organizations found. Try creating one!</p>
          )}
        </div>
      )}
    </div>
  );
};
