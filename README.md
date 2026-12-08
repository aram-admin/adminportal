# Aram FTC — Admin Portal

React/Vite SPA for Super Admins, Admins and Sub-Admins to manage candidates, verify employers, track requirements and monitor metrics.

The backend API and the candidate/employer user portal live in a separate repository (`aramdev2026-coder/Hire-Blue`). This portal calls that API; set `VITE_API_URL` in `admin_portal/.env` (defaults to `http://localhost:5000`).

## Running locally
```bash
cd admin_portal
npm install
npm run dev
```

## Build and deploy
```bash
cd admin_portal
npm run build
```
Netlify settings are in `admin_portal/netlify.toml`.
