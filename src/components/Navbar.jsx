import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { HeartHandshake, ShieldCheck, Menu, X, LogOut, User, Sparkles, Award, Calendar, PlusCircle, DollarSign, Flame, Building2 } from 'lucide-react';

export const Navbar = () => {
  const { user, role, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] flex items-center justify-center text-white shadow-md shadow-rose-500/20 group-hover:scale-105 transition-transform duration-300">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-rose-900 bg-clip-text text-transparent">
                Voluntra
              </span>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full ml-2 border border-rose-100">
                AI Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                isActive('/') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Home
            </Link>

            {role === 'volunteer' && (
              <>
                <Link
                  to="/volunteer/dashboard"
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                    isActive('/volunteer/dashboard') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Award className="w-4 h-4 text-rose-500" />
                  Dashboard
                </Link>
                <Link
                  to="/volunteer/events"
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                    isActive('/volunteer/events') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Calendar className="w-4 h-4 text-amber-500" />
                  Browse Events
                </Link>
              </>
            )}

            {role === 'organizer' && (
              <>
                <Link
                  to="/organizer/dashboard"
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                    isActive('/organizer/dashboard') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Award className="w-4 h-4 text-rose-500" />
                  Dashboard
                </Link>
                <Link
                  to="/organizer/organization"
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                    isActive('/organizer/organization') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-amber-500" />
                  Organization
                </Link>
                <Link
                  to="/organizer/events/new"
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                    isActive('/organizer/events/new') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <PlusCircle className="w-4 h-4 text-rose-500" />
                  Create Event
                </Link>
              </>
            )}

            {role === 'sponsor' && (
              <Link
                to="/sponsor/dashboard"
                className={`px-4 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                  isActive('/sponsor/dashboard') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <DollarSign className="w-4 h-4 text-amber-500" />
                Sponsor Dashboard
              </Link>
            )}

            <Link
              to="/sponsor"
              className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                isActive('/sponsor') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              For Sponsors
            </Link>

            {user && (
              <Link
                to="/feed"
                className={`px-4 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                  isActive('/feed') ? 'bg-white shadow-xs text-rose-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <Flame className="w-4 h-4 text-rose-500" />
                Feed
              </Link>
            )}
          </nav>

          {/* User Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
                <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-xs border border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center text-xs font-bold shadow-xs">
                    {user.avatarInitials || user.name?.substring(0, 2).toUpperCase() || 'US'}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-800 leading-none">{user.name || user.contactPerson || user.organizationName}</p>
                    <p className="text-[10px] text-rose-500 font-semibold capitalize mt-0.5">{role}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2.5 rounded-full text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/volunteer/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-rose-600 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/volunteer/register"
                  className="px-5 py-2.5 rounded-full text-sm font-semibold gradient-btn shadow-md flex items-center gap-2"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
          >
            Home
          </Link>
          {role === 'volunteer' && (
            <>
              <Link
                to="/volunteer/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
              >
                Volunteer Dashboard
              </Link>
              <Link
                to="/volunteer/events"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
              >
                Browse Events
              </Link>
            </>
          )}
          {role === 'organizer' && (
            <>
              <Link
                to="/organizer/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
              >
                Organizer Dashboard
              </Link>
              <Link
                to="/organizer/events/new"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
              >
                Create Event
              </Link>
            </>
          )}
          {role === 'sponsor' && (
            <Link
              to="/sponsor/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
            >
              Sponsor Dashboard
            </Link>
          )}
          <Link
            to="/sponsor"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
          >
            For Sponsors
          </Link>
          {user && (
            <Link
              to="/feed"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-600"
            >
              Community Feed
            </Link>
          )}

          {user ? (
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F2547A] to-[#F59E0B] text-white flex items-center justify-center font-bold">
                  {user.avatarInitials || 'US'}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{user.name || user.contactPerson || user.organizationName}</p>
                  <p className="text-xs text-rose-500 font-medium capitalize">{role}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
              <Link
                to="/volunteer/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl border border-slate-300 font-semibold text-slate-700"
              >
                Log In
              </Link>
              <Link
                to="/volunteer/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl gradient-btn font-semibold shadow-md"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
