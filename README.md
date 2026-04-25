# 🚀 Student Portfolio — MERN Stack

A full-stack Student Portfolio website built with **MongoDB, Express, React, and Node.js**.

---

## ✅ Features

- **Authentication** — JWT-based signup & login with bcrypt password hashing
- **Backend API** — RESTful Express API with input validation
- **Database** — MongoDB with Mongoose ODM
- **Project Management** — Add, edit, delete, and feature projects
- **Public Portfolio** — Shareable portfolio page per user
- **Profile Editor** — Skills, bio, social links, title, location
- **Responsive Design** — Works on all screen sizes
- **Protected Routes** — Auth-gated pages on both frontend and backend

---

## 📁 Project Structure

```
portfolio/
├── server/                  # Express backend
│   ├── config/db.js         # MongoDB connection
│   ├── middleware/auth.js   # JWT middleware
│   ├── models/
│   │   ├── User.js          # User schema
│   │   └── Project.js       # Project schema
│   ├── routes/
│   │   ├── auth.js          # /api/auth routes
│   │   └── projects.js      # /api/projects routes
│   └── index.js             # Server entry point
├── client/                  # React frontend
│   ├── public/index.html
│   └── src/
│       ├── context/AuthContext.js
│       ├── components/
│       │   ├── Navbar.js
│       │   └── ProjectModal.js
│       ├── pages/
│       │   ├── Home.js       # Landing page
│       │   ├── Login.js
│       │   ├── Signup.js
│       │   ├── Dashboard.js  # Manage projects
│       │   ├── Portfolio.js  # Public portfolio view
│       │   └── Profile.js    # Edit profile
│       ├── App.js            # Routes
│       └── index.js
├── .env.example
├── .gitignore
└── package.json
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas free tier)

### Step 1 — Clone & Install

```bash
git clone <your-repo-url>
cd portfolio

# Install backend dependencies
npm install

# Install frontend dependencies
cd client && npm install && cd ..
```

### Step 2 — Environment Variables

```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=change_this_to_a_long_random_string
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

> **For MongoDB Atlas:** Replace `MONGODB_URI` with your Atlas connection string.
> Get it at: https://cloud.mongodb.com → Connect → Drivers → Node.js

### Step 3 — Run in Development

```bash
# From root folder — runs both server and client
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/health

---

## 🌐 Deployment

### Option A — Render (Recommended, Free)

**Backend:**
1. Push code to GitHub
2. Go to https://render.com → New → Web Service
3. Connect your repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `node server/index.js`
5. Add Environment Variables (from `.env`)
6. Deploy → copy the URL (e.g. `https://portfolio-api.onrender.com`)

**Frontend:**
1. Go to https://render.com → New → Static Site
2. Connect same repo
3. Set:
   - **Root Directory:** `client`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `build`
4. Add Environment Variable:
   - `REACT_APP_API_URL` = your backend Render URL
5. Deploy

> Update `client/package.json` proxy to your Render backend URL for production.

---

### Option B — Vercel (Frontend) + Railway (Backend)

**Backend on Railway:**
1. Go to https://railway.app → New Project → Deploy from GitHub
2. Select your repo
3. Add environment variables
4. Railway auto-detects Node.js and runs `npm start`
5. Copy the generated URL

**Frontend on Vercel:**
1. Go to https://vercel.com → New Project → Import from GitHub
2. Set **Root Directory** to `client`
3. Add env var: `REACT_APP_API_URL=<railway-url>`
4. Deploy

---

### Option C — MongoDB Atlas (Database)

1. Go to https://cloud.mongodb.com
2. Create free M0 cluster
3. Add a database user (username + password)
4. Whitelist IP: `0.0.0.0/0` (allow all for deployment)
5. Click Connect → Drivers → copy the connection string
6. Replace `<password>` in the URI and paste into your `.env`

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login, returns JWT |
| GET | `/api/auth/me` | ✅ | Get current user |
| PUT | `/api/auth/profile` | ✅ | Update profile |

### Projects
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/projects/user/:userId` | ❌ | Public portfolio |
| GET | `/api/projects/mine` | ✅ | My projects |
| POST | `/api/projects` | ✅ | Add project |
| PUT | `/api/projects/:id` | ✅ | Edit project |
| DELETE | `/api/projects/:id` | ✅ | Delete project |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| State | React Context API |
| HTTP | Axios |
| Backend | Node.js, Express 4 |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Validation | express-validator |
| Notifications | react-hot-toast |
| Dev Tools | Nodemon, Concurrently |

---

## 📬 Submission Checklist

- [x] Real user authentication (signup & login)
- [x] Proper backend system (Express REST API)
- [x] Database integration (MongoDB + Mongoose)
- [x] Clean, well-structured code
- [ ] Deploy backend (Render / Railway)
- [ ] Deploy frontend (Render / Vercel)
- [ ] Submit GitHub repo link
- [ ] Submit deployed website link

---

## 👩‍💻 Author

Built for Full Stack Developer Internship — Round 2 Assignment.
