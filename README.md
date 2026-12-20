# Synat Rubber Products

Website for **Synat Rubber Products**, an ISO 9001:2015 certified manufacturer of industrial rubber components (Oil Seals, O-Rings, Bonded Seals, Hydraulic Packings and more) based in Vasai, Maharashtra, since 1977.

The project has two parts:

- **frontend** — a React + TypeScript single-page site built with Vite and Tailwind CSS.
- **backend** — an Express API that serves the product catalogue and emails website enquiries over SMTP.

## Features

- Product catalogue (22 products) with compound filters and text search
- Product datasheets, printable catalogue and ISO certificate viewer
- Company, clients, infrastructure and contact sections
- Enquiry form that sends an email to the company through the backend
- Rate-limited, validated enquiry endpoint (5 requests / 15 min per IP)

## Tech stack

| Layer    | Tools |
|----------|-------|
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS 4, lucide-react |
| Backend  | Node.js, Express 4, Nodemailer, express-rate-limit, dotenv |
| Data     | Static catalogue in `frontend/src/data/catalog.ts` (no database) |

## Project structure

```
Synat-Rubber-Products/
├── package.json            # Root scripts: install, run and build everything
├── backend/
│   ├── server.js           # Express app entry point
│   ├── config/mailer.js    # SMTP email delivery
│   ├── controllers/        # Product and enquiry handlers
│   ├── data/products.js    # Reads the catalogue from the frontend (single source of truth)
│   ├── middleware/         # 404 and error handlers
│   ├── routes/             # /api/products and /api/enquiries
│   └── .env.example        # Backend environment template
├── frontend/
│   ├── index.html
│   ├── vite.config.ts      # Dev server on :5173, proxies /api to :5000
│   ├── public/assets/      # Logo, photos, ISO certificate, catalogue PDF
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css       # Tailwind theme
│       ├── components/     # Page sections, modals, product cards
│       └── data/catalog.ts # Products, clients, infrastructure, contact info
└── docs/
    └── design/             # Original HTML mockup and reference screenshots
```

The product catalogue lives only in `frontend/src/data/catalog.ts`. The backend reads that same file at startup, so product data is never duplicated. Edit products there and both the site and the API pick up the change (restart the backend).

## Images and assets

All images are local files in `frontend/public/assets/`, served from `/assets/...`. Every product and factory photo comes from the official catalogue PDF.

| Folder | Contents | Size |
|--------|----------|------|
| `brand/` | `logo.png` (transparent), `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`, `hero.jpg`, `iso-certificate.jpg`, `og-image.jpg` (link preview) | various |
| `products/` | One photo per product, named by product id (e.g. `or-nbr-90.jpg`) | 800 × 400 (2:1) |
| `infrastructure/` | One photo per factory unit (e.g. `two-roll-mixing-mill.jpg`) | 640 × 400 (8:5) |
| `docs/` | `Synat-Rubber-Products-Catalogue.pdf`, downloadable from the catalogue window | 6.5 MB |

Paths are set in `frontend/src/data/catalog.ts` (`BRAND_ASSETS`, and the `image` field of each product and infrastructure unit). To replace a photo, overwrite the file with one of the same name and size ratio. The founder and proprietor portraits are not in the catalogue: add them to `brand/` (3:4 portrait, at least 300 × 400 px) and set `founderPhoto` / `leadershipPhoto` in `BRAND_ASSETS`.

## Prerequisites

- **Node.js 20 or newer** (22 LTS recommended) and npm
- An SMTP account (e.g. Gmail with an App Password) if you want the enquiry form to send emails

## Getting started

### 1. Install dependencies

From the project root:

```bash
npm run install:all
```

This installs the root tooling, then the backend and frontend packages.

### 2. Configure the backend

Copy the example file and fill in your values:

```bash
# macOS / Linux
cp backend/.env.example backend/.env

# Windows (PowerShell)
Copy-Item backend\.env.example backend\.env
```

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Port for the API | `5000` |
| `CLIENT_URL` | Frontend origin allowed by CORS | `http://localhost:5173` |
| `SMTP_HOST` | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port (`465` uses SSL, `587` uses STARTTLS) | `465` |
| `SMTP_USER` | SMTP login; also the "from" address | `you@example.com` |
| `SMTP_PASS` | SMTP password or App Password | |
| `ENQUIRY_RECEIVER_EMAIL` | Inbox that receives enquiries | `sales@example.com` |

The site runs without SMTP settings; only the enquiry form will reply with "Email delivery is not configured" (HTTP 503) until they are set.

The frontend needs no environment file.

### 3. Run in development

```bash
npm run dev
```

This starts both servers together:

- Website: http://localhost:5173
- API: http://localhost:5000 (the website reaches it through the Vite proxy at `/api`)

To run them separately, use `npm run dev:backend` and `npm run dev:frontend` in two terminals.

### 4. Build for production

```bash
npm run build     # outputs static files to frontend/dist
npm start         # starts the API (no file watching)
```

Serve `frontend/dist` from any static host (Netlify, Vercel, Nginx, etc.) and route `/api/*` to the backend. Set `CLIENT_URL` in `backend/.env` to the deployed site's URL so CORS allows it.

## Root scripts

| Command | What it does |
|---------|--------------|
| `npm run install:all` | Install root, backend and frontend dependencies |
| `npm run dev` | Run backend and frontend together in watch mode |
| `npm run dev:backend` | Run only the API (`node --watch`) |
| `npm run dev:frontend` | Run only the Vite dev server |
| `npm run build` | Production build of the frontend |
| `npm start` | Start the API in production mode |
| `npm run lint` | Type-check the frontend (`tsc --noEmit`) |

## API reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check, returns `{ "status": "ok" }` |
| GET | `/products` | All products with a count |
| GET | `/products/:slug` | One product by id, e.g. `/products/or-nbr-90` |
| GET | `/products/category/:category` | Filter by compound: `nbr`, `fkm`, `ptfe`, `other` |
| GET | `/products/material/:material` | Text match on compound, hardness and specs, e.g. `viton` |
| GET | `/products/featured` | Reserved; returns an empty list (no featured products defined) |
| POST | `/enquiries` | Send an enquiry email |

`POST /enquiries` body (JSON):

```json
{
  "name": "Your Name",
  "company": "Company Ltd",
  "email": "you@company.com",
  "phone": "+91 98765 43210",
  "product": "O-Rings (NBR 90)",
  "notes": "Quantity, size and application details"
}
```

`name`, `company`, `email` and `product` are required; `phone` and `notes` are optional. Responses: `202` sent, `400` invalid input, `429` rate limit reached, `503` SMTP not configured.

## Troubleshooting

- **Port already in use** — change `PORT` in `backend/.env` (and the proxy target in `frontend/vite.config.ts`), or stop the other process.
- **Enquiry form says the service is unreachable** — the backend is not running; start it with `npm run dev:backend`.
- **CORS error in production** — `CLIENT_URL` must exactly match the site's origin, including `https://` and no trailing slash.
- **An image shows a grey placeholder** — the file named in `catalog.ts` is missing from `frontend/public/assets/`; check the file name and extension.
