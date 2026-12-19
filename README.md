# Coach Canada Tours — SEO-Optimized Next.js Charter Bus Platform

A statically pre-rendered, SEO-optimized **Next.js (App Router + TypeScript + Tailwind CSS)** web application built for **Coach Canada Tours** (`coachcanadatours.ca`), engineered to rank on **Google.ca** across 55 static & SSG pages.

## Core Architecture & SEO Silos

- **Homepage (`/`)**: Hero quick-quote widget, Canadian trust bar, interactive fleet filter grid, services showcase, provincial hubs, intercity routes, verified testimonials, and `FAQPage` + `LocalBusiness` + `AggregateRating` + `Service` JSON-LD schemas.
- **Services Silo (`/services` & `/services/[slug]`)**: Dedicated pages for Corporate Events & Conferences, Airport Group Transfers, Weddings & Private Parties, School Trips & Campus Shuttles, Sports Teams (Hockey, etc.), Multi-Day Tours & Sightseeing, Employee & Recurring Shuttles, and Ski & Winter Resort Transfers.
- **Fleet Silo (`/fleet` & `/fleet/[slug]`)**: 56-Passenger Luxury Motorcoach, 46–55 Passenger Executive Coach, 24–33 Passenger Minibus / Mini-Coach, 14-Passenger Executive Sprinter Van, and Wheelchair-Accessible Coaches (AODA/ACA).
- **Locations / Local SEO Silo (`/locations` & `/locations/[city]`)**: Ontario (`toronto-charter-bus`, `ottawa-coach-charter`, `niagara-falls-charter-bus`), Quebec (`montreal-coach-hire`, `quebec-city-coach-hire`), British Columbia (`vancouver-bus-rental`, `whistler-group-shuttle`, `victoria-charter-bus`), and Alberta (`calgary-charter-bus`, `banff-charter-bus`, `edmonton-charter-bus`).
- **Popular Routes Silo (`/routes` & `/routes/[route]`)**: Toronto to Niagara Falls, Toronto to Montreal, Vancouver to Whistler, Calgary to Banff, Montreal to Quebec City, and Ottawa to Montreal—each with 2026 CAD vehicle pricing tables.
- **Blog / Travel Guides Content Hub (`/blog` & `/blog/[slug]`)**: All 10 long-tail Canadian group travel, CAD pricing, hockey, wedding, winter safety, and YYZ arrival guides with `Article` schema and internal cross-links.
- **Technical SEO & Canadian Localization**: `en-CA` / `fr-CA` `hreflang` alternates (plus `/fr` landing page), Canadian spelling, CAD pricing, auto-generated `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, sticky mobile quote/call bar, and 3-step lead-generation quote builder (`/quote`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```
