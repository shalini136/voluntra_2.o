import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-slate-100">
        <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">404 Page Not Found</h1>
        <p className="text-slate-600 text-sm mb-8 leading-relaxed">
          The civic page or route you requested does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold gradient-btn shadow-md w-full"
        >
          <Home className="w-4 h-4" /> Back to Home Page
        </Link>
      </div>
    </div>
  );
};
