import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { DollarSign, User, Mail, Phone, Lock, Building, ArrowRight } from 'lucide-react';

export const SponsorRegister = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!formData.organizationName || !formData.contactPerson || !formData.email || !formData.password) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      const res = await axiosInstance.post('/send-otp', { email: formData.email, role: 'sponsor' });
      if (res.success) {
        toast.success('OTP sent to your email!');
        setStep(2);
      }
    } catch (err) { /* Handled */ } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) { toast.error('Enter 6-digit OTP'); return; }
    
    setLoading(true);
    try {
      const res = await axiosInstance.post('/sponsor/register', { ...formData, otp });
      if (res.success) {
        toast.success('Sponsor account registered!');
        login(res.data.sponsor, res.data.token, 'sponsor');
        navigate('/sponsor/dashboard');
      }
    } catch (err) {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
            <DollarSign className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Sponsor Registration</h2>
          <p className="text-sm text-slate-500 mt-1">Fund verified civic initiatives & receive impact reports</p>
        </div>

        <form onSubmit={step === 1 ? handleSendOtp : handleRegister} className="space-y-5">
          {step === 1 && (
            <>
              <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Company / Organization Name</label>
            <div className="relative">
              <Building className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="EcoSolutions Ltd"
                value={formData.organizationName}
                onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-sm text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Contact Person</label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Vikram Sundaram"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-sm text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                placeholder="contact@ecosolutions.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-sm text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Phone Number</label>
            <div className="relative">
              <Phone className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="tel"
                placeholder="+91 44 2345 6789"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-sm text-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-sm text-slate-800"
              />
            </div>
          </div>

            </>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="text-center p-4 bg-[#FAF9F6] border border-slate-200 rounded-2xl">
                <Mail className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-800">Verify Your Email</p>
                <p className="text-xs text-slate-500 mt-1">We sent a 6-digit code to <strong>{formData.email}</strong></p>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 text-center">Enter OTP Code</label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  className="w-full text-center tracking-[1em] font-mono text-2xl py-4 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center gap-2 mt-6"
          >
            {loading ? 'Processing...' : step === 1 ? 'Send OTP' : 'Verify & Register'} <ArrowRight className="w-4 h-4" />
          </button>

          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-700 mt-2"
            >
              ← Back to edit details
            </button>
          )}
        </form>

        <div className="text-center mt-6 pt-6 border-t border-slate-100">
          <p className="text-xs text-slate-500 font-medium">
            Already registered?{' '}
            <Link to="/sponsor/login" className="text-emerald-600 font-bold hover:underline">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
