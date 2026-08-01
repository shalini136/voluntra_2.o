import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import { Loader } from '../../components/Loader';
import toast from 'react-hot-toast';
import { DollarSign, ShieldCheck, HeartHandshake, CheckCircle2, ArrowRight, Sparkles, CreditCard } from 'lucide-react';

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];

export const DonatePage = () => {
  const { eventId } = useParams();
  const { user } = useContext(AuthContext);

  const [event, setEvent] = useState(null);
  const [runningTotal, setRunningTotal] = useState(6420);
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState(user?.name || user?.organizationName || 'EcoSolutions Ltd');
  const [donorEmail, setDonorEmail] = useState(user?.email || 'contact@ecosolutions.com');
  const [message, setMessage] = useState('Proud to fund coastal plastic recovery and verified community service.');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [completedDonation, setCompletedDonation] = useState(null);

  useEffect(() => {
    fetchEventAndTotal();
  }, [eventId]);

  const fetchEventAndTotal = async () => {
    setLoading(true);
    try {
      const [evtRes, totalRes] = await Promise.all([
        axiosInstance.get(`/events/${eventId}`),
        axiosInstance.get(`/donations/event/${eventId}/total`)
      ]);
      if (evtRes.success) setEvent(evtRes.data);
      if (totalRes.success) setRunningTotal(totalRes.data.totalFundsRaised || 6420);
    } catch (err) {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!donorName || !donorEmail || !finalAmount || finalAmount <= 0) {
      toast.error('Please enter a valid donor name, email, and amount');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axiosInstance.post('/donations', {
        eventId,
        sponsorId: user?.role === 'sponsor' ? user.id : null,
        donorName,
        donorEmail,
        amount: finalAmount,
        message
      });

      if (res.success) {
        toast.success(res.message);
        setCompletedDonation(res.data.donation);
        setRunningTotal(res.data.totalFundsRaised);
      }
    } catch (err) {
      // Handled
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading Event Donation Portal..." />;
  if (!event) return <div className="text-center py-20">Event not found.</div>;

  if (completedDonation) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4">
        <div className="bg-white rounded-3xl p-8 sm:p-10 text-center shadow-2xl border border-emerald-100 space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
              Payment Verified (Test Mode Sandbox)
            </span>
            <h1 className="text-3xl font-black text-slate-900 mt-3">Thank You for Your Impact!</h1>
            <p className="text-sm text-slate-600 mt-2">
              Your contribution of <strong className="text-emerald-600 font-extrabold">₹{completedDonation.amount.toLocaleString()}</strong> has been recorded for <span className="font-bold text-slate-900">{event.title}</span>.
            </p>
          </div>

          <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 font-mono space-y-1">
            <p>Transaction ID: {completedDonation.paymentId}</p>
            <p className="font-bold text-slate-900">New Running Total Raised: ₹{runningTotal.toLocaleString()}</p>
          </div>

          <div className="pt-2">
            <Link
              to={`/volunteer/events/${event._id}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm gradient-btn shadow-md"
            >
              View Public Event Page <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 space-y-8">
      
      {/* Header Box */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
            Civic Fundraiser
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">{event.title}</h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">Organized by {event.organizerName}</p>
        </div>

        <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-slate-200 text-center shrink-0">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Running Total Raised</span>
          <span className="text-2xl font-black text-rose-600">₹{runningTotal.toLocaleString()}</span>
        </div>
      </div>

      {/* DONATION FORM */}
      <form onSubmit={handleDonate} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
        
        {/* Preset Selection */}
        <div>
          <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
            Select Donation Amount (₹ INR)
          </label>
          <div className="grid grid-cols-4 gap-3 mb-3">
            {PRESET_AMOUNTS.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
                className={`py-3 rounded-2xl font-extrabold text-sm border transition-all ${
                  selectedAmount === amt && !customAmount
                    ? 'bg-rose-500 text-white border-rose-500 shadow-md'
                    : 'bg-[#FAF9F6] text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                ₹{amt.toLocaleString()}
              </button>
            ))}
          </div>

          <input
            type="number"
            placeholder="Or enter custom amount in ₹"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-bold text-slate-900 bg-[#FAF9F6]"
          />
        </div>

        {/* Donor Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Donor Name / Organization</label>
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Donor Email</label>
            <input
              type="email"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm text-slate-800"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Public Support Note</label>
          <textarea
            rows="2"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 rounded-2xl border border-slate-200 text-xs text-slate-800"
          ></textarea>
        </div>

        {/* Sandbox Checkout Info */}
        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between text-xs text-amber-900">
          <span className="font-bold flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-amber-600" /> Razorpay Test Sandbox Integration
          </span>
          <span className="bg-white px-2.5 py-1 rounded-lg border border-amber-300 font-extrabold text-[11px]">
            Test Payment Ready ✓
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-2xl font-bold text-sm gradient-btn shadow-lg flex items-center justify-center gap-2"
        >
          {submitting ? 'Processing Payment...' : `Complete Test Payment of ₹${finalAmount.toLocaleString()}`}
        </button>

      </form>

    </div>
  );
};
