# Uday Gurav — 3D React.js & Django Portfolio

Modern, mobile-responsive developer portfolio built with **React.js + Vite + Three.js + Framer Motion** on the frontend and **Django REST Framework + Gmail SMTP** on the backend.

## Folder Structure

```text
portfolio/
├── backend/                  # Django + DRF + Gmail SMTP backend
│   ├── config/               # Settings, URLs, WSGI/ASGI
│   ├── contact/              # ContactMessage model, serializer, views, admin
│   ├── manage.py
│   └── requirements.txt
├── frontend/                 # React.js + Three.js 3D frontend
│   ├── public/images/        # Portfolio & profile images
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/       # Navbar, Footer, SectionHeading
│   │   │   ├── sections/     # Hero, About, Skills, Services, Projects, Contact
│   │   │   └── three/        # Three.js HeroCanvas, 3D TiltCard
│   │   ├── data/             # portfolioData.js
│   │   ├── services/         # api.js
│   │   ├── styles/           # global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
```

## Running Locally

### 1. Start the Django Backend (Port 8000)
```powershell
cd d:\projects\portfolio\backend
.\.venv\Scripts\python.exe manage.py runserver 8000
```

### 2. Start the React Frontend (Port 5173)
```powershell
cd d:\projects\portfolio\frontend
npm run dev
```

Open `http://localhost:5173` in your browser. Submitting the contact form sends a `POST /api/contact/` request to Django, saves the message to SQLite, sends an HTML confirmation email to the sender, and forwards the inquiry to `udayagurav@gmail.com`.
