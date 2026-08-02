import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { User, Mail, Phone, Lock, Tag, ArrowRight, ShieldCheck } from 'lucide-react';

const SKILL_OPTIONS = ['Logistics', 'Crowd Management', 'First Aid', 'Event Setup', 'Social Media', 'Registration', 'Environment', 'Teaching', 'Media & Photography'];

export const VolunteerRegister = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [selectedSkills, setSelectedSkills] = useState(['Logistics']);
  const [interests, setInterests] = useState('Environment, Community Service');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('');

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email is required';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    if (!formData.password || formData.password.length < 8) errs.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await axiosInstance.post('/send-otp', { email: formData.email, role: 'volunteer' });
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
      const interestsArray = interests.split(',').map(i => i.trim()).filter(Boolean);
      const res = await axiosInstance.post('/volunteer/register', {
        ...formData,
        skills: selectedSkills,
        interests: interestsArray,
        otp
      });

      if (res.success) {
        toast.success('Welcome to Voluntra! Account created.');
        login(res.data.volunteer, res.data.token, 'volunteer');
        navigate('/volunteer/dashboard');
      }
    } catch (err) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Volunteer Registration</h2>
          <p className="text-sm text-slate-500 mt-1">Create your profile to start earning verified service hours</p>
        </div>

        <form onSubmit={step === 1 ? handleSendOtp : handleRegister} className="space-y-5">
          
          {step === 1 && (
            <>
              {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Full Name</label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Priya Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800"
              />
            </div>
            {errors.name && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                placeholder="priya@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800"
              />
            </div>
            {errors.email && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Phone Number</label>
            <div className="relative">
              <Phone className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800"
              />
            </div>
            {errors.phone && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.phone}</p>}
          </div>

          {/* Skills Multi-Select */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Skills (Multi-select)
            </label>
            <div className="flex flex-wrap gap-2 bg-[#FAF9F6] p-3.5 rounded-2xl border border-slate-200">
              {SKILL_OPTIONS.map((skill) => {
                const selected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      selected
                        ? 'bg-rose-500 text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {skill} {selected && '✓'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800"
                />
              </div>
              {errors.password && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500 text-sm text-slate-800"
                />
              </div>
              {errors.confirmPassword && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>
          </>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="text-center p-4 bg-[#FAF9F6] border border-slate-200 rounded-2xl">
                <Mail className="w-8 h-8 text-rose-500 mx-auto mb-2" />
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
                  className="w-full text-center tracking-[1em] font-mono text-2xl py-4 rounded-2xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl font-bold text-sm gradient-btn shadow-lg flex items-center justify-center gap-2 mt-6"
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
            <Link to="/volunteer/login" className="text-rose-600 font-bold hover:underline">
              Log in here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};
