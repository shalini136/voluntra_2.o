import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { FAQWidget } from './components/FAQWidget';

import { LandingPage } from './pages/LandingPage';
import { NotFound } from './pages/NotFound';
import { Feed } from './pages/Feed';

import { VolunteerRegister } from './pages/volunteer/VolunteerRegister';
import { VolunteerLogin } from './pages/volunteer/VolunteerLogin';
import { VolunteerDashboard } from './pages/volunteer/VolunteerDashboard';
import { BrowseEvents } from './pages/volunteer/BrowseEvents';
import { EventDetail } from './pages/volunteer/EventDetail';

import { OrganizerRegister } from './pages/organizer/OrganizerRegister';
import { OrganizerLogin } from './pages/organizer/OrganizerLogin';
import { OrganizerDashboard } from './pages/organizer/OrganizerDashboard';
import { CreateEvent } from './pages/organizer/CreateEvent';
import { ManageApplicants } from './pages/organizer/ManageApplicants';
import { EventControlRoom } from './pages/organizer/EventControlRoom';
import { OrgSetup } from './pages/organizer/OrgSetup';
import { OrgDashboard } from './pages/organizer/OrgDashboard';

import { SponsorLanding } from './pages/sponsor/SponsorLanding';
import { SponsorRegister } from './pages/sponsor/SponsorRegister';
import { SponsorLogin } from './pages/sponsor/SponsorLogin';
import { SponsorDashboard } from './pages/sponsor/SponsorDashboard';
import { DonatePage } from './pages/donate/DonatePage';
import { CertificateVerify } from './pages/verify/CertificateVerify';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#FAF9F6] text-slate-800 font-sans">
          
          
          <FAQWidget />
          
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1E293B',
                color: '#FFFFFF',
                borderRadius: '16px',
                fontSize: '13px',
                fontWeight: '600',
              },
            }}
          />

          <Navbar />

          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/sponsor" element={<SponsorLanding />} />
              <Route path="/donate/:eventId" element={<DonatePage />} />
              <Route path="/verify/:certificateId" element={<CertificateVerify />} />
              
              <Route
                path="/feed"
                element={
                  <ProtectedRoute>
                    <Feed />
                  </ProtectedRoute>
                }
              />

              {/* Volunteer Auth & Protected */}
              <Route path="/volunteer/register" element={<VolunteerRegister />} />
              <Route path="/volunteer/login" element={<VolunteerLogin />} />
              <Route
                path="/volunteer/dashboard"
                element={
                  <ProtectedRoute allowedRole="volunteer">
                    <VolunteerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/volunteer/events"
                element={
                  <ProtectedRoute allowedRole="volunteer">
                    <BrowseEvents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/volunteer/events/:id"
                element={
                  <ProtectedRoute allowedRole="volunteer">
                    <EventDetail />
                  </ProtectedRoute>
                }
              />

              {/* Organizer Auth & Protected */}
              <Route path="/organizer/register" element={<OrganizerRegister />} />
              <Route path="/organizer/login" element={<OrganizerLogin />} />
              <Route
                path="/organizer/organization/setup"
                element={
                  <ProtectedRoute allowedRole="organizer">
                    <OrgSetup />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/organization"
                element={
                  <ProtectedRoute allowedRole="organizer">
                    <OrgDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/dashboard"
                element={
                  <ProtectedRoute allowedRole="organizer">
                    <OrganizerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/events/new"
                element={
                  <ProtectedRoute allowedRole="organizer">
                    <CreateEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/events/:id/applicants"
                element={
                  <ProtectedRoute allowedRole="organizer">
                    <ManageApplicants />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/events/:id/manage"
                element={
                  <ProtectedRoute allowedRole="organizer">
                    <EventControlRoom />
                  </ProtectedRoute>
                }
              />

              {/* Sponsor Auth & Protected */}
              <Route path="/sponsor/register" element={<SponsorRegister />} />
              <Route path="/sponsor/login" element={<SponsorLogin />} />
              <Route
                path="/sponsor/dashboard"
                element={
                  <ProtectedRoute allowedRole="sponsor">
                    <SponsorDashboard />
                  </ProtectedRoute>
                }
              />

              {/* 404 Catch All */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />

        </div>
      </Router>
    </AuthProvider>
  );
}
