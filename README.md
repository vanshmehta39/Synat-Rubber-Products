# Synat Rubber Products

Website for **Synat Rubber Products**, an ISO 9001:2015 certified manufacturer of industrial rubber components (Oil Seals, O-Rings, Bonded Seals, Hydraulic Packings and more) based in Vasai, Maharashtra, since 1977.

The project has two parts:

- **frontend** — a React + TypeScript single-page site built with Vite and Tailwind CSS.
- **backend** — an Express API that serves the product catalogue and can email enquiries over SMTP (the website form itself uses WhatsApp).

## Features

- **Home page:** hero with an exploded view of the main seal types, a product finder by application, the five-step manufacturing process, company story with proprietor and founder, ISO certificate, companies we supply and an enquiry prompt
- **Products page:** Amazon-style catalogue of 22 products with application and material filters, search and sort; filters are kept in the URL so filtered views can be shared
- **Product pages:** a 3D model that can be turned, zoomed and cut open, the photo, key ratings, overview, uses, material guide, specifications and test data, and related products
- **Enquiry list:** visitors collect products with quantities (saved in their browser) and send them all in one WhatsApp message
- **Search:** header search on every page (or press `/`) by name, part code, material or equipment
- **Enquiry page:** three steps: catalogue products (photo picker) or a custom-made part, the customer's details; then WhatsApp (`whatsapp` in `CONTACT_INFO`) or email, with the enquiry written out. Photos are not uploaded: a customer who has some ticks a box, the message says so, and the last screen shows how to attach them
- **Companies we supply:** logo tiles that link to each company's website, in the order of `CLIENTS` in `catalog.ts` (the first gets a double-width tile); companies without a logo get a branded monogram
- Responsive from 320 px phones to wide desktops; respects the "reduce motion" accessibility setting

## Tech stack

| Layer    | Tools |
|----------|-------|
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS 4, React Router 7, Motion, lucide-react, Archivo (self-hosted font) |
| Backend  | Node.js, Express 4, Nodemailer, express-rate-limit, dotenv |
| Data     | Static catalogue in `frontend/src/data/` (no database) |

Animations use Motion for the hero, menus and the enquiry form, the browser's native View Transitions for page changes and product filtering (a product photo glides from its card into the product page), and CSS scroll-driven animation for blocks settling in as they scroll into view. Browsers without View Transitions (Firefox) simply switch pages instantly.

## Pages

| URL | Page |
|-----|------|
| `/` | Home |
| `/products` | Catalogue; accepts `?area=`, `?material=`, `?q=` and `?sort=name` |
| `/products/:id` | Product page, e.g. `/products/or-nbr-90` |
| `/enquiry` | Enquiry form; `?product=:id` pre-selects a product |

## Project structure

```
Synat-Rubber-Products/
├── vercel.json               # Vercel build, page routing and caching
├── package.json              # Root scripts: install, run and build everything
├── backend/
│   ├── server.js             # Express app; also serves the built site in production
│   ├── config/mailer.js      # SMTP email delivery
│   ├── controllers/          # Product and enquiry handlers
│   ├── data/products.js      # Reads the catalogue from the frontend (single source of truth)
│   ├── middleware/           # 404 and error handlers
│   ├── routes/               # /api/products and /api/enquiries
│   └── .env.example          # Backend environment template
├── frontend/
│   ├── index.html
│   ├── vite.config.ts        # Dev server on :5173, proxies /api to :5000
│   ├── public/assets/        # Logo, photos, client logos, certificate, catalogue PDF
│   └── src/
│       ├── main.tsx, router.tsx, index.css   # Entry, routes, theme
│       ├── components/       # Header, footer, product card, client tile, lightbox
│       ├── sections/         # Home page sections
│       ├── pages/            # Home, Products, Product detail, Enquiry, Not found
│       ├── lib/              # Product helpers, page titles
│       └── data/
│           ├── catalog.ts        # Products, clients, process steps, contact details
│           └── productDetails.ts # Overview, features, specs and applications per product
└── docs/design/              # Original HTML mockup and reference screenshots
```

Products are defined once in `frontend/src/data/catalog.ts`; the backend reads that same file at startup. Detailed page content for each product is in `productDetails.ts`, and the material guide and test data from the catalogue are in `productMaterials.ts`, both keyed by the same product id.

### 3D models

There are no model files. `src/three/models.ts` describes each part by its cross-section, `geometry.ts` turns that into a mesh, and `viewer.ts` draws it with plain WebGL2 (about 9 KB compressed in total, loaded only on product pages). It redraws only while something is moving and frees its graphics memory when the page is left. A new product needs an entry in `MODELS` under its product id; without WebGL2 the page shows the photo.

## Design

| Token | Value | Use |
|-------|-------|-----|
| Forest | `#173F31` | Dark sections, primary buttons |
| Green | `#306C54` | Logo green; links and accents |
| Red | `#D81B26` | Logo red; only the "Send enquiry" action |
| Steel | `#84898C` | Logo grey; secondary text and rules |
| Paper | `#F3F5F3` | Page background |

Type is Archivo throughout: a wide, heavy cut for headings and the normal width for text. Tokens live in `frontend/src/index.css`.

## Images and assets

All images are local files in `frontend/public/assets/`, served from `/assets/...`. Product and factory photos come from the official catalogue PDF; client logos come from each client's own website.

| Folder | Contents | Size |
|--------|----------|------|
| `brand/` | `logo.png` (transparent), favicons, `apple-touch-icon.png`, `proprietor.jpg`, `iso-certificate.jpg`, `og-image.jpg` (link preview) | various |
| `products/` | One photo per product, named by product id (e.g. `or-nbr-90.jpg`) | 800 × 400 (2:1) |
| `infrastructure/` | One photo per factory unit (e.g. `two-roll-mixing-mill.jpg`) | 640 × 400 (8:5) |
| `seals/` | Hero renders, one transparent image per part, all from the same camera; positions are in `SealAssembly.tsx` | 840 x 840 WebP |
| `clients/` | One logo per client, white background, trimmed | up to 200 px tall |
| `docs/` | `Synat-Rubber-Products-Catalogue.pdf` | 6.5 MB |

To replace a photo, overwrite the file with one of the same name and shape. To add a client logo, put the file in `clients/` and set `logo` for that client in `CLIENTS` in `catalog.ts`. The founder and proprietor portraits are `brand/founder.jpg` and `brand/proprietor.jpg` (3:4).

## Prerequisites

- **Node.js 20 or newer** (22 LTS recommended) and npm
- An SMTP account (e.g. Gmail with an App Password) only if you use the `/api/enquiries` email endpoint

## Getting started

### 1. Install dependencies

From the project root:

```bash
npm run install:all
```

This installs the root tooling, then the backend and frontend packages (run it again after pulling changes that add packages).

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

The website does not need SMTP settings; only a direct `POST /api/enquiries` will reply with "Email delivery is not configured" (HTTP 503) until they are set.

The frontend needs no environment file.

### 3. Run in development

```bash
npm run dev
```

This starts both servers together:

- Website: http://localhost:5173
- API: http://localhost:5000 (the website reaches it through the Vite proxy at `/api`)

To run them separately, use `npm run dev:backend` and `npm run dev:frontend` in two terminals.

### 4. Build and run in production

```bash
npm run build     # builds the website into frontend/dist
npm start         # starts the API and serves the built website
```

The site and API then run together at http://localhost:5000 (or your `PORT`). The server sends `index.html` for page URLs such as `/products/or-nbr-90`, so direct links and page refreshes work. Set `CLIENT_URL` in `backend/.env` to the public site address, e.g. `https://www.synatrubber.com`.

### 5. Deploy on Vercel

The website does not call the backend, so Vercel hosts only the frontend. `vercel.json` in the project root holds all the settings.

1. Push the project to GitHub, then in Vercel choose **Add New > Project** and import the repository.
2. Leave **Root Directory** as the project root (not `frontend`), and leave the build settings as they are.
3. No environment variables are needed. Press **Deploy**.
4. Add the company's domain under **Settings > Domains**, then redeploy once so link previews use the new address.

Each push to `main` then updates the live site. On another static host, publish `frontend/dist` and serve `index.html` for page URLs.

## Root scripts

| Command | What it does |
|---------|--------------|
| `npm run install:all` | Install root, backend and frontend dependencies |
| `npm run dev` | Run backend and frontend together in watch mode |
| `npm run dev:backend` | Run only the API (`node --watch`) |
| `npm run dev:frontend` | Run only the Vite dev server |
| `npm run build` | Production build of the frontend |
| `npm start` | Start the API and serve the built website |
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
- **WhatsApp does not open from the enquiry form** — the browser blocked the new tab; use the "Open WhatsApp again" button.
- **CORS error in production** — `CLIENT_URL` must exactly match the site's origin, including `https://` and no trailing slash.
- **An image shows a grey placeholder** — the file named in `catalog.ts` is missing from `frontend/public/assets/`; check the file name and extension.
