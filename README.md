# MS TAWAKKAL — Concrete Products Manufacturing & Supply Website

Official web application for **MS TAWAKKAL**, a precast concrete products manufacturer and supplier serving Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi, and nearby serviceable areas in Pakistan.

**Tagline:** *Building Strength. Delivering Quality.*

---

## Business Overview

- **Business Name:** MS TAWAKKAL
- **Industry:** Concrete Products Manufacturing & Supply
- **Phone / WhatsApp:** `0313 5233677` (`+92 313 5233677`)
- **Islamabad Office:** Office #303, 3rd Floor, Royalium Square, Allied Bank Building, Faisal Hills, Islamabad, Pakistan
- **Manufacturing Plant:** MS Tawakkal Kerbstone & Block Factory, Market Ratta Sha, GT Road, Margalla, Taxila, Pakistan

---

## Product Catalogue (9 Core Product Lines)

1. **Hollow Concrete Blocks** (`/products/hollow-concrete-blocks`)
2. **Solid Concrete Blocks** (`/products/solid-concrete-blocks`)
3. **Concrete Bricks** (`/products/concrete-bricks`)
4. **Concrete Kerbstones** (`/products/concrete-kerbstones`)
5. **Concrete Tuff Tiles** (`/products/concrete-tuff-tiles`)
6. **Concrete Pavers** (`/products/concrete-pavers`)
7. **Terrazzo Tiles** (`/products/terrazzo-tiles`)
8. **Chips Tiles** (`/products/chips-tiles`)
9. **Concrete Water Channels** (`/products/concrete-water-channels`)

---

## Key Features

- **Brand-Consistent Architectural UI:** Preserves the official MS TAWAKKAL light and dark logos with deep royal navy (`#0B1935`), controlled brand red (`#C8191E`), brand green (`#0E8A42`), and concrete-inspired neutrals.
- **Complete Multi-Page Architecture:** Homepage (`/`), About Us (`/about`), Products Catalogue (`/products`), 9 static-generated Product Detail Pages (`/products/[slug]`), Manufacturing & Factory (`/manufacturing`), Projects & Applications (`/projects`), Contact Us (`/contact`), and Request a Quote (`/quote`).
- **WhatsApp Conversion Channels:** Floating WhatsApp support widget, Hero and Footer CTAs, and product-specific pre-filled `wa.me/923135233677` enquiry links on every product card and detail page.
- **Validated & Transparent Forms:** Contact and Quotation forms with client-side validation, optional backend endpoint integration (`NEXT_PUBLIC_FORM_ENDPOINT`), and direct formatted WhatsApp submission when no email backend is configured.
- **Technical & Local SEO:** Unique page titles and meta descriptions, canonical URLs, Open Graph metadata, `LocalBusiness` and `Product` JSON-LD structured data, automatic `/sitemap.xml`, `/robots.txt`, and ready-to-enable Google Search Console / GA4 hooks.
- **Centralized Content Management:** Update business details, product specifications, and FAQs easily from `src/data/`.

---

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Static Site Generation)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Fonts:** Plus Jakarta Sans, Inter, JetBrains Mono (via `next/font/google`)

---

## Project Structure

```text
src/
├── app/
│   ├── about/              # About Us page
│   ├── contact/            # Contact Us page with office & factory maps
│   ├── manufacturing/      # Manufacturing & Factory photography page
│   ├── products/
│   │   ├── [slug]/         # Individual SSG product detail pages
│   │   └── page.tsx        # Filterable product catalogue
│   ├── projects/           # Projects & Applications gallery
│   ├── quote/              # Request a Quotation page
│   ├── globals.css         # Theme tokens & utility styles
│   ├── layout.tsx          # Root layout, fonts, metadata, JSON-LD
│   ├── not-found.tsx       # Branded 404 page
│   ├── page.tsx            # Homepage
│   ├── robots.ts           # Dynamic robots.txt
│   └── sitemap.ts          # Dynamic XML sitemap
├── components/             # Reusable UI, navigation, footer, forms, gallery
└── data/
    ├── business.ts         # Centralized contact, addresses, WhatsApp helpers
    ├── faqs.ts             # Frequently asked questions
    └── products.ts         # All 9 products, galleries & editable specs
public/
└── images/                 # Official brand logos and product/yard photos
```

---

## Getting Started Locally

### Prerequisites
- Node.js 18+ (tested with Node.js 24)
- npm

### Installation & Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure values as needed:

```env
NEXT_PUBLIC_SITE_URL=https://mstawakkal.com
NEXT_PUBLIC_FORM_ENDPOINT=
NEXT_PUBLIC_GSC_VERIFICATION=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

- `NEXT_PUBLIC_SITE_URL`: Live production URL used for canonical links, Open Graph, `sitemap.xml`, and `robots.txt`.
- `NEXT_PUBLIC_FORM_ENDPOINT`: Optional form endpoint (e.g., Formspree, Web3Forms, or custom API). If left blank, forms guide visitors to send their validated enquiry directly via WhatsApp without faking email delivery.
- `NEXT_PUBLIC_GSC_VERIFICATION`: Optional Google Search Console verification code.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Optional Google Analytics 4 Measurement ID.

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/) (Next.js is detected automatically).
3. Add your environment variables in Vercel Project Settings.
4. Deploy and attach your custom domain, then submit `/sitemap.xml` in Google Search Console.
