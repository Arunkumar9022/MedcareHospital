# 🏥 MedCarePlus - Full Stack Hospital Management System

A complete, production-ready hospital website built with **React.js** (frontend) and **Node.js/Express** (backend), with MongoDB for data storage.

---

## 📁 Project Structure

```
hospital-app/
├── backend/                    # Node.js + Express API
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── models/
│   │   ├── User.js             # User model (patients, doctors, admins)
│   │   ├── Doctor.js           # Doctor profile model
│   │   └── Appointment.js      # Appointment model
│   ├── routes/
│   │   ├── auth.js             # Login, register, profile
│   │   ├── doctors.js          # Doctor CRUD operations
│   │   ├── appointments.js     # Appointment management
│   │   ├── patients.js         # Patient management
│   │   └── departments.js      # Department listings
│   ├── server.js               # Main Express server
│   ├── .env.example            # Environment variables template
│   └── package.json
│
├── frontend/                   # React.js Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js       # Navigation bar
│   │   │   └── Footer.js       # Footer
│   │   ├── context/
│   │   │   └── AuthContext.js  # Global auth state
│   │   ├── pages/
│   │   │   ├── Home.js         # Landing page with hero, stats, departments
│   │   │   ├── Login.js        # Login form
│   │   │   ├── Register.js     # Registration form
│   │   │   ├── Doctors.js      # Doctor search + booking modal
│   │   │   ├── Departments.js  # All medical departments
│   │   │   └── Dashboard.js    # Patient dashboard (appointments, profile)
│   │   ├── App.js              # Routes
│   │   ├── index.js            # Entry point
│   │   └── index.css           # Global styles (CSS variables, components)
│   └── package.json
│
└── package.json                # Root scripts (run both with concurrently)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone & Install

```bash
# Install all dependencies at once
npm run install:all

# OR install individually:
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_db
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Run Development Servers

```bash
# From root — runs BOTH backend and frontend
npm run dev

# OR run separately:
npm run server    # Backend on http://localhost:5000
npm run client    # Frontend on http://localhost:3000
```

---

## 🌐 Pages & Features

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, stats, departments, testimonials |
| Departments | `/departments` | All 12 medical departments with details |
| Doctors | `/doctors` | Search, filter, and book appointments |
| Login | `/login` | JWT-based login |
| Register | `/register` | Patient/Doctor registration |
| Dashboard | `/dashboard` | Appointments, profile management |

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Doctors
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/doctors` | Get all doctors |
| GET | `/api/doctors/:id` | Get doctor by ID |
| POST | `/api/doctors` | Create doctor (admin) |
| PUT | `/api/doctors/:id` | Update doctor |
| DELETE | `/api/doctors/:id` | Delete doctor (admin) |

### Appointments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/appointments` | Get user's appointments |
| POST | `/api/appointments` | Book appointment |
| PUT | `/api/appointments/:id/status` | Update status |
| DELETE | `/api/appointments/:id` | Cancel appointment |

### Departments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/departments` | List all departments |
| GET | `/api/departments/:id` | Department details |

---

## 🎨 Design System

CSS Variables (edit `index.css`):
```css
--primary: #0a3d62       /* Navy blue */
--accent: #00b4d8        /* Cyan */
--success: #2ecc71
--warning: #f39c12
--danger: #e74c3c
--font-display: 'Playfair Display'
--font-body: 'DM Sans'
```

---

## 🔐 Authentication

- JWT tokens stored in `localStorage`
- Protected routes via `protect` middleware
- Role-based access with `authorize('admin', 'doctor')` middleware
- Roles: `patient` | `doctor` | `admin`

---

## 📦 Tech Stack

**Frontend:** React 18, React Router v6, Axios, CSS Custom Properties

**Backend:** Node.js, Express 4, MongoDB, Mongoose, JWT, bcryptjs, dotenv

---

## 🛠 Next Steps / Extensions

- [ ] Payment integration (Razorpay / Stripe)
- [ ] Email notifications (Nodemailer)
- [ ] Real-time chat with Socket.io
- [ ] Admin panel with analytics
- [ ] Video consultation (WebRTC)
- [ ] Medical records upload (AWS S3)
- [ ] Push notifications
- [ ] PWA support
