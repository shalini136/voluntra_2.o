import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Loader } from '../components/Loader';
import { Heart, Calendar, Users, Clock, Flame } from 'lucide-react';
import toast from 'react-hot-toast';

export const Feed = () => {
  const [posts, setPosts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeed();
  }, []);

  const fetchFeed = async () => {
    try {
      const res = await axiosInstance.get('/feed');
      if (res.success) {
        setPosts(res.data);
      }
    } catch (err) {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      const res = await axiosInstance.post(`/feed/${postId}/like`);
      if (res.success) {
        setPosts(prev => prev.map(p => p._id === postId ? { ...p, likes: p.likes + 1 } : p));
      }
    } catch (err) {
      // Handled
    }
  };

  if (loading) return <Loader label="Loading Community Feed..." />;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 space-y-8">
      <div className="text-center space-y-2 mb-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-3">
          <Flame className="w-10 h-10 text-rose-500" /> Community Impact Feed
        </h1>
        <p className="text-slate-500 text-sm">Discover recent completed events and celebrate civic impact.</p>
      </div>

      {!posts || posts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <Calendar className="w-16 h-16 mx-auto text-slate-300 mb-4" />
          <h2 className="text-xl font-bold text-slate-800">No events completed yet</h2>
          <p className="text-slate-500 mt-2">Check back soon for stories of community impact.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map(post => (
            <div key={post._id} className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 relative overflow-hidden group hover:shadow-2xl transition-all">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F2547A] to-[#F59E0B]"></div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">{post.title}</h2>
                  <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mt-1">Hosted by {post.organizationName}</p>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  {new Date(post.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-slate-100 mb-6 text-slate-700 text-sm leading-relaxed italic">
                "{post.summary}"
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold">
                    <Users className="w-4 h-4" /> {post.volunteersCount} Heroes
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold">
                    <Clock className="w-4 h-4" /> {post.hoursLogged} Hrs
                  </div>
                </div>

                <button 
                  onClick={() => handleLike(post._id)}
                  className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 rounded-full hover:bg-rose-100 transition-colors"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span className="font-bold text-sm">{post.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
