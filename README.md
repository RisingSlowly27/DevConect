# DevConnect

DevConnect is a MERN-stack developer analytics and consistency platform that consolidates coding activities across GitHub, LeetCode, and Codeforces into a unified glassmorphic portfolio featuring active streaks, custom skill visualizations, and computed developer ratings.

---

## 🚀 Key Features

* **Multi-Platform Integration**: Securely connect and consolidate telemetry from GitHub (repos, stars, languages), LeetCode (solves by difficulty), and Codeforces (contests count, ratings, rankings).
* **Automatic Integration Fallbacks**: Graceful fallback and simulated data generation to handle third-party API rate limits and off-line states cleanly.
* **Composite Developer Score (DevScore)**: A gamified metric computed from repos, stars, followers, LeetCode solves, Codeforces ratings, and consistency streaks.
* **Unified Contribution Heatmap**: A color-weighted 120-day timeline grid displaying combined commit and solve logs with tooltips and source filters.
* **Interactive SVG Analytics**: High-fidelity charts built with Recharts, including skill radar webs, 30-day activity progressions, and language breakdown pies.
* **Ecosystem Leaderboard**: A search directory ranking developers by DevScore and streak milestones.
* **Shareable Portfolios**: Public, recruiter-friendly pages for any user accessible via `/profile/:username`.

---

## 🛠️ Technology Stack

* **Frontend**: React (Vite build system), Recharts (data visualization), Lucide React (icons), and Custom CSS (glassmorphism design system).
* **Backend**: Node.js, Express (REST API), JSON Web Tokens (JWT), and Axios (third-party client).
* **Database**: MongoDB & Mongoose (Object Document Mapper).

---

## 📂 Project Structure

```text
DevConnect/
├── backend/                  # Node.js + Express backend
│   ├── middleware/           # Auth validation guard
│   ├── models/               # MongoDB Mongoose schemas (User, Profile)
│   ├── routes/               # API endpoints (Auth, Profiles, Integrations)
│   ├── .env.example          # Backend environment template
│   └── server.js             # Express app bootstrap
└── frontend/                 # React client SPA (Vite)
    ├── src/
    │   ├── components/       # Heatmap and Navigation elements
    │   ├── context/          # Auth Context & token handlers
    │   ├── pages/            # View pages (Home, Dashboard, Explore, etc.)
    │   └── main.jsx          # React app entry point
    └── .env.example          # Frontend environment template
```

---

## ⚙️ Environment Variables Setup

### Backend Environment Configuration
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/devconnect
JWT_SECRET=your_jwt_signature_secret_key
```

### Frontend Environment Configuration
Create a `.env` file in the `frontend/` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🏃 Local Run Instructions

### 1. Run the Backend
```bash
cd backend
npm install
npm run dev
```
*The server will boot on port `5000` and connect to the local MongoDB instance.*

### 2. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
*Vite will compile development assets and host the client app at `http://localhost:5173`.*
