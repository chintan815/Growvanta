# GrowVanta — Social Media Management & Digital Marketing Agency Platform

> **“We Manage Your Social. You Grow Your Business.”**

GrowVanta is a full-stack, modern, premium, responsive agency web application built with **React.js (Vite)** for the frontend and **Node.js + Express.js + MongoDB** for the backend. It empowers local businesses, startups, creators, and brands to scale their online presence through professional social media management, content creation, branding, and performance marketing.

---

## 🎨 Design System & Visual Style

- **Color Palette**:
  - **Primary**: Deep Navy / Dark Blue (`#070D1B`, `#0A1128`)
  - **Secondary**: Electric Blue (`#3A86FF`) & Purple (`#8338EC`)
  - **Accent Gradients**: Blue → Indigo → Purple → Pink
  - **Typography**: Google Fonts (`Inter`, `Plus Jakarta Sans`, `Poppins`)
- **Key Visual Features**:
  - **3D Graphic Arrow Elements**: Floating 3D perspective growth arrows pointing towards conversion buttons and stats.
  - **Creative SVG Mouse Arrow Cursor**: Custom neon 3D arrow pointer (`#3A86FF`) transitioning to a gold/amber arrow (`#F59E0B ↗`) on clickable links & buttons.
  - **Glassmorphism UI**: High-contrast dark mode cards with backdrop blurs and subtle borders.
  - **Floating WhatsApp Widget**: Quick chat integration on every page.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React.js 18 (Vite)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM (v6)
- **SEO & Meta**: React Helmet Async

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ORM)
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs
- **Email Notifications**: Nodemailer
- **Validation**: express-validator & slugify
- **Environment Management**: dotenv & CORS

---

## 📄 Website Pages (11 Complete Views)

1. **Home**: Hero section with interactive social dashboard mockup, animated stats (*50+ Brands Managed, 500+ Content Pieces, 3X Engagement, 95% Satisfaction*), Trust logos, 8 Service cards, Why GrowVanta blueprint, 5-Step process, Portfolio gallery, Monthly/Yearly Pricing toggle, Testimonials slider, and CTA banner.
2. **About Us**: Agency story, Mission, Vision, 5 Core Values (*Creativity, Transparency, Consistency, Results, Innovation*), and Team showcase.
3. **Services**: Full breakdown of all 8 core services with feature checklists.
4. **Pricing**: Packages (*Starter - ₹7,999/mo, Growth - ₹14,999/mo, Premium - ₹24,999/mo*) + FAQ Accordion.
5. **Portfolio & Case Studies**: Category filter tabs (*All, Social Media, Branding, Reels, Ads, Content*) + case study modal view with problem, solution, and impact metrics (*+220% Reach, +140% Engagement, +85% Website Traffic*).
6. **Testimonials**: Star ratings, client avatars, reviews grid, and carousel.
7. **Contact Us**: Full consultation booking form connected directly to backend `POST /api/contact` with field validation and immediate success feedback.
8. **Blog & Blog Details**: Filterable articles, search bar, author metadata, read time, and single post view (`/blog/:slug`).
9. **Privacy Policy**: Data protection and governance.
10. **Terms & Conditions**: Agency service terms and IP rights.
11. **Admin Control Panel**:
    - **Login (`/admin/login`)**: Protected JWT admin login.
    - **Dashboard (`/admin/dashboard`)**: Stat cards, consultation inquiries management with real-time lead updates, blog post CRUD manager with modal editor.

---

## 📁 Folder Structure

```
d:/Growvanta/
├── backend/
│   ├── config/          # MongoDB database connection
│   ├── controllers/     # Express route handlers (Auth, Contact, Blog, Portfolio, etc.)
│   ├── middleware/      # JWT Protection & Error Handlers
│   ├── models/          # Mongoose Schemas (User, Contact, Blog, Portfolio, etc.)
│   ├── routes/          # REST API endpoints
│   ├── utils/           # Nodemailer & Database Seeder script
│   ├── server.js        # Main Express server entry point
│   ├── .env             # Backend Environment config
│   └── package.json
├── frontend/
│   ├── public/          # Favicon, robots.txt, sitemap.xml
│   ├── src/
│   │   ├── components/  # Reusable UI components (Navbar, Footer, Hero, Arrow3D, etc.)
│   │   ├── pages/       # 11 React page views
│   │   ├── services/    # Axios API client
│   │   ├── App.jsx      # Router configuration
│   │   ├── index.css    # Custom Tailwind & CSS Cursor definitions
│   │   └── main.jsx     # Entry point
│   ├── .env             # Frontend Environment config
│   └── package.json
├── package.json         # Workspace root scripts
└── README.md
```

---

## 🚀 Quick Start & Installation

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **MongoDB**: Installed locally on `127.0.0.1:27017` or a remote MongoDB Atlas URI.

### 2. Environment Variables

Create/verify `.env` files in both `backend/` and `frontend/`:

**`backend/.env`**:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/growvanta
JWT_SECRET=growvanta_secret_jwt_key_2026_super_secure
EMAIL_USER=noreply@growvanta.com
EMAIL_PASSWORD=your_email_app_password
ADMIN_EMAIL=contact@growvanta.com
WHATSAPP_NUMBER=919876543210
```

**`frontend/.env`**:
```env
VITE_API_URL=http://localhost:5000/api
VITE_WHATSAPP_NUMBER=919876543210
```

---

### 3. Install Dependencies & Seed Database

1. **Install Root Dependencies** (if needed) or run in respective folders:
   ```bash
   # In backend/
   cd backend
   npm install

   # In frontend/
   cd ../frontend
   npm install
   ```

2. **Seed Initial Agency Data & Admin User**:
   ```bash
   cd backend
   npm run seed
   ```
   *Creates default admin credentials:*
   - **Email**: `admin@growvanta.com`
   - **Password**: `Admin@123456`

---

### 4. Running Development Servers

#### Method A: From Workspace Root (`D:\Growvanta`)
- **Backend API**:
  ```bash
  npm run dev:backend
  ```
- **Frontend App**:
  ```bash
  npm run dev:frontend
  ```

#### Method B: From Separate Terminals
- **Terminal 1 (Backend)**:
  ```bash
  cd backend
  npm run dev
  ```
  *(Server runs on `http://localhost:5000`)*

- **Terminal 2 (Frontend)**:
  ```bash
  cd frontend
  npm run dev
  ```
  *(Vite app runs on `http://localhost:5173`)*

---

## 🌐 Production Build

To compile a production-ready bundle of the React frontend:

```bash
cd frontend
npm run build
```

---

## 🔌 Key REST API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | Admin JWT Authentication |
| `GET` | `/api/auth/profile` | Private/Admin | Get current admin profile |
| `POST` | `/api/contact` | Public | Submit new client consultation inquiry |
| `GET` | `/api/contact` | Private/Admin | Retrieve all consultation leads |
| `DELETE`| `/api/contact/:id` | Private/Admin | Delete lead record |
| `GET` | `/api/blogs` | Public | Get all blog articles (with optional search/category filter) |
| `GET` | `/api/blogs/:slug` | Public | Get single blog article details |
| `POST` | `/api/blogs` | Private/Admin | Create a new blog post |
| `DELETE`| `/api/blogs/:id` | Private/Admin | Delete a blog post |
| `GET` | `/api/portfolio` | Public | Get work portfolio items |
| `POST` | `/api/portfolio` | Private/Admin | Add new portfolio item |
| `GET` | `/api/testimonials` | Public | Get client reviews |

---

## 📝 License

This project is open-source and available under the [ISC License](LICENSE).
