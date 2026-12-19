# Synat Rubber Products

The approved React frontend remains unchanged in `frontend/Synat_zip`. The separate Express backend is in `backend` and has no database.

## Project structure

- `frontend/Synat_zip` — existing, approved React/Vite website (not modified)
- `backend` — Express API, email enquiry service, validation, and rate limit
- `backend/data/products.js` — read-only adapter for the existing approved catalogue; it prevents duplicate or invented product information

## Run locally on Windows 11

Open two PowerShell terminals from the project root.

Frontend (port 5173):

```powershell
cd .\frontend\Synat_zip
npm.cmd install --legacy-peer-deps
npm.cmd run dev
```

Backend (port 5000):

```powershell
cd .\backend
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

URLs: frontend `http://localhost:5173`; backend `http://localhost:5000`. The Vite development proxy forwards frontend `/api` requests to the backend, while CORS also allows both `http://localhost:5173` and `http://localhost:3000`.

## API

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:slug` (example: `or-nbr-90`)
- `GET /api/products/category/:category` (example: `nbr`)
- `GET /api/products/material/:material` (example: `fkm`)
- `GET /api/products/featured` — returns no products because the approved catalogue has no featured flag
- `POST /api/enquiries`

Example enquiry body:

```json
{
  "name": "Rajesh Kulkarni",
  "company": "Praveen Industries",
  "email": "procurement@example.com",
  "phone": "+91 9892926678",
  "product": "O-Rings",
  "notes": "Please share availability."
}
```

The enquiry endpoint validates and sanitizes input and allows five requests per address every 15 minutes. It does not retain submissions. Without SMTP configuration it truthfully returns `503` and does not claim delivery.

## SMTP

Set these in `backend/.env` (never commit that file): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `ENQUIRY_RECEIVER_EMAIL`. `SMTP_USER` is used as the sending address; the recipient is `ENQUIRY_RECEIVER_EMAIL`.

## Updating products

Update the existing approved catalogue at `frontend/Synat_zip/src/data/catalog.ts`. The backend reads that local source at startup, so it automatically serves the same product data after a backend restart.
