## Universal Resume Builder

Full-stack resume generation platform that lets candidates craft resumes, capture voice input, version their changes, download branded PDFs with QR codes, and gather mentor feedback in real time. The repo contains both the Node.js/Express backend (PDF/QR generation + MongoDB persistence) and the React/Vite frontend rendered with handcrafted CSS.

---

### ✨ Highlights
- **Guided resume creation** with photo upload, live preview, and microphone-assisted fields.
- **Automatic assets:** PDFs rendered via pdfmake and profile QR codes for quick sharing.
- **Version history & comments:** Every update becomes a locked version with threaded mentor feedback.
- **Modern UI without frameworks:** Responsive layout powered by `src/styles.css` (no Tailwind dependency).
- **Download-ready profile view:** `/profile/:id` mimics a polished single-page resume.

---

### 🗂 Project Structure
```
universal-resume-builder/
├── backend/           # Express API, MongoDB models, PDF generation
│   ├── controllers/
│   ├── routes/
│   ├── utils/
│   └── server.js
├── frontend/          # React + Vite SPA
│   ├── src/components/
│   ├── src/pages/
│   └── src/styles.css
└── README.md          # You are here
```

---

### 🧰 Tech Stack
| Layer     | Tools |
|-----------|-------|
| Frontend  | React 19, Vite 5+, Axios, React Router, Web Speech API |
| Styling   | Plain CSS (custom design system in `src/styles.css`) |
| Backend   | Node.js, Express, Mongoose, Multer, QRCode, pdfmake |
| Database  | MongoDB / MongoDB Atlas |

---

### ⚙️ Prerequisites
- Node.js 18+ and npm
- MongoDB instance (Atlas or local)

---

### 🚀 Quick Start
1. **Clone**
   ```bash
   git clone <repo-url>
   cd universal-resume-builder
   ```

2. **Backend setup**
   ```bash
   cd backend
   cp .env.example .env   # create your env file (see below)
   npm install
   npm run dev            # or `node server.js`
   ```

   `.env` essentials:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/resumes
   CLIENT_URL=http://localhost:5173
   ```

3. **Frontend setup**
   ```bash
   cd frontend
   cp .env.example .env   # optional, defaults to localhost
   npm install
   npm run dev            # launches Vite on http://localhost:5173
   ```

   `frontend/.env` options:
   ```
   VITE_API_URL=http://localhost:5000
   VITE_APP_URL=http://localhost:5173
   ```

4. Open the frontend URL, create resumes, and check MongoDB to confirm documents.

---

### 🧪 Helpful Commands
| Context         | Command                     |
|-----------------|-----------------------------|
| Backend dev     | `npm run dev` (nodemon)     |
| Backend start   | `node server.js`            |
| Frontend dev    | `npm run dev`               |
| Frontend build  | `npm run build`             |
| Frontend preview| `npm run preview`           |

---

### 🔌 Key API Routes (backend)
| Method | Route                               | Description |
|--------|-------------------------------------|-------------|
| `POST` | `/api/resume/create`                | Create resume, upload photo, generate PDF & QR |
| `POST` | `/api/resume/update/:id`            | Update resume and create new version |
| `GET`  | `/api/resume`                       | List all resumes |
| `GET`  | `/api/resume/:id`                   | Fetch single resume |
| `GET`  | `/api/resume/:id/versions`          | Fetch version history for resume |
| `GET`  | `/api/resume/version/:versionId`    | Fetch a specific version |
| `GET`  | `/api/comments/:versionId`          | List comments for a version |
| `POST` | `/api/comments/:versionId`          | Add mentor/admin comment |

Uploads live under `/uploads`, PDFs under `/generated_resumes`, both served statically by Express.

---

### 🧱 Frontend Highlights
- `src/pages/CreateResume.jsx` — voice-enabled form with live preview.
- `src/pages/Dashboard.jsx` — searchable list of all resumes.
- `src/pages/Profile.jsx` — printable resume layout with QR/PDF links.
- `src/pages/VersionHistory.jsx` — sidebar of versions + inline comments.
- `src/styles.css` — single source of truth for typography, buttons, cards, resume components.

---

### 🔐 Notes & Next Steps
- Add authentication before exposing public edit endpoints.
- Consider file storage (S3, Cloudinary) for production photo/QR assets.
- Add automated tests (Jest/Supertest for backend, Vitest/React Testing Library for frontend).

Happy building! 🎉

