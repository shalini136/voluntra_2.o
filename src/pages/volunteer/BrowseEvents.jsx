import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import { EventCard } from '../../components/EventCard';
import { Loader } from '../../components/Loader';
import { Search, Filter, Calendar } from 'lucide-react';

const CATEGORY_OPTIONS = ['All', 'Environment', 'Education', 'Social Service', 'Community', 'Health', 'Disaster Relief'];

export const BrowseEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetchEvents();
  }, [category]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      let url = '/events?status=published';
      if (category !== 'All') url += `&category=${category}`;
      const res = await axiosInstance.get(url);
      if (res.success) {
        setEvents(res.data);
      }
    } catch (err) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter((e) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    return (
      e.title.toLowerCase().includes(term) ||
      e.description.toLowerCase().includes(term) ||
      (e.location?.address || '').toLowerCase().includes(term)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Calendar className="w-8 h-8 text-rose-500" /> Browse Published Civic Events
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Apply for open volunteer roles, participate in live drives, & record service hours
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search events or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800 bg-[#FAF9F6]"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
        {CATEGORY_OPTIONS.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all whitespace-nowrap ${
              category === cat
                ? 'bg-rose-500 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      {loading ? (
        <Loader label="Fetching published civic events..." />
      ) : filteredEvents.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center shadow-xl border border-slate-100">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800">No events found</h3>
          <p className="text-xs text-slate-500 mt-1">Try adjusting your search query or category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}

    </div>
  );
};
