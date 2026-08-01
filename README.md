# Voluntra — AI-Powered Volunteer & Event Management Platform

> **Real service. Verified impact. Recorded forever.**

Voluntra is a civic-tech platform connecting Volunteers, Community Organizers, and CSR Sponsors. It features Claude AI role matching, flyer brochure parsing, automated report drafting, webcam & GPS check-in verification, live event control rooms, verifiable PDF certificates, and transparent sponsorship fundraising.

---

## 🌟 Key Tech Stack & Features

- **Frontend:** React 18, Vite, React Router DOM, Axios, Tailwind CSS, Framer Motion, Lucide React, react-hot-toast.
- **Backend:** Node.js + Express (REST API, JWT auth with `volunteer` / `organizer` / `sponsor` role claims).
- **Database:** MongoDB via Mongoose (Includes automatic fallback to `mongodb-memory-server` if no local/remote MongoDB instance is reachable for 100% zero-setup execution out-of-the-box).
- **AI Services:** Anthropic SDK (`@anthropic-ai/sdk`) powered by Claude 3.5 API with intelligent heuristic fallback generators.
- **QR & Verification:** `qrcode` npm package, webcam face capture, browser geolocation, public verification endpoint (`/verify/:certificateId`).

---

## 🚀 Quick Start & Installation

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **NPM**: v9.0.0 or higher

### 2. Environment Variables (`server/.env`)
Create a `.env` file in the `server/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/voluntra
JWT_SECRET=voluntra_secret_jwt_key_2026_secure
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```
*(Note: If `MONGODB_URI` is omitted or un-reachable, the backend automatically boots an in-memory database. If `ANTHROPIC_API_KEY` is omitted, intelligent rule-based AI generators ensure 100% of features continue working seamlessly).*

### 3. Start Backend Server
```bash
cd server
npm install
npm start
```
*The server automatically populates initial story seed data on boot (Rotaract SSN, Beach Cleanup Drive, Priya, EcoSolutions Ltd).*

### 4. Start Frontend Client
In the root project directory:
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📖 Coherent Storyline & Demo Accounts

### 1. Volunteer Account ("Priya")
- **Email:** `priya@example.com`
- **Password:** `password123`
- **Story Context:** Priya is an accepted volunteer in the Logistics role for the "Beach Cleanup Drive". She has checked in/out and possesses an official verified certificate (`VOL-BEACH-2026-PRIYA`).

### 2. Organizer Account ("Rotaract Club of SSN")
- **Email:** `rotaract@ssn.edu`
- **Password:** `password123`
- **Story Context:** Hosts civic events, uses the 3-mode creation builder (Upload Brochure, AI Draft, Manual Form), AI applicant fit scoring, and operates the live Control Room.

### 3. Sponsor Account ("EcoSolutions Ltd")
- **Email:** `contact@ecosolutions.com`
- **Password:** `password123`
- **Story Context:** Corporate sponsor with an accepted sponsorship request for the Beach Cleanup Drive, having contributed ₹6,420 in CSR funds.

---

## 🔒 Security & Route Privileges

- **Public Routes:** `/`, `/sponsor`, `/verify/:certificateId`, `/donate/:eventId`, `/volunteer/register`, `/volunteer/login`, `/organizer/register`, `/organizer/login`, `/sponsor/register`, `/sponsor/login`.
- **Volunteer Protected Routes:** `/volunteer/dashboard`, `/volunteer/events`, `/volunteer/events/:id`.
- **Organizer Protected Routes:** `/organizer/dashboard`, `/organizer/events/new`, `/organizer/events/:id/applicants`, `/organizer/events/:id/manage`.
- **Sponsor Protected Routes:** `/sponsor/dashboard`.
