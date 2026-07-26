# Sparsh Setu

A responsive website that bridges rural communities with education, digital awareness, scholarships, nearby places info and donation support.
"Sparsh Setu" means **a bridge of touch** — connecting villages to opportunities.

> Built with plain **HTML, CSS and JavaScript** (with a Supabase backend for forms).

---

## Theme

Education · Digital Awareness · Rural Development

## Color Palette

| Purpose    | Color      | Hex       |
| ---------- | ---------- | --------- |
| Primary    | Cyan/Teal  | `#0891b2` |
| Secondary  | Green      | `#16a34a` |
| Background | Light Cyan | `#f0fdfa` |
| Text       | Dark       | `#0f172a` |
| Accent     | Emerald    | `#059669` |

## Fonts

- **Poppins** — for headings
- **Open Sans** — for body text

(Both loaded from Google Fonts.)

---

## File Structure

```
Sparsh-Setu/
├── index.html        # Main HTML page (all sections)
├── style.css         # All styles, organized by section with comments
├── script.js         # All JavaScript (ES module, Supabase, PWA, translate)
├── sw.js             # Service Worker for offline PWA mode
├── manifest.json     # PWA manifest (installable app)
├── README.md         # This file
├── assets/           # Extra project assets
└── images/           # Photos and SVG images & PWA icons
    ├── IMG_2507.jpg
    ├── 4c711cd9-f77e-49dc-9bab-0889ebb72b06.jpg
    ├── a7fd4b23-2656-4221-b2bc-52deca0f5422.jpg
    ├── f83b515d-d3b6-4790-bfd7-d496c2d75ce1.jpg
    ├── hero-bg.svg
    ├── hero-illustration.svg
    ├── gallery-5.svg
    ├── gallery-6.svg
    ├── icon-192.svg
    └── icon-512.svg
```

---

## Sections of the Website

1. **Navigation Bar** — sticky, with logo, links, mobile hamburger menu, dark mode toggle and language translate dropdown
2. **Hero Section** — title, subtitle, two buttons and a photo
3. **About Section** — project description and three feature cards
4. **Statistics Section** — four animated counters
5. **Resources Section** — six resource cards with icons and detailed descriptions
6. **Scholarship & Government Schemes** — six cards with working links to official portals
7. **Digital Safety Section** — six colorful safety tip cards
8. **Nearest Important Places** — six cards (Hospital, Pharmacy, Library, Police Station, School, Bank/ATM) with "Find Now" buttons that open Google Maps
9. **Image Gallery** — photos with hover zoom effect
10. **Testimonials** — three review cards (student, teacher, volunteer)
11. **Student Registration** — form that saves to a Supabase database
12. **Donate & Support** — donation form (with quick amount chips) that saves to a Supabase database
13. **Contact Section** — contact form (saves to Supabase) and contact information
14. **Footer** — quick links, resources, social icons and copyright

## Extra Features

- Back to Top button
- Dark Mode toggle (saved in the browser using localStorage)
- Scroll Progress bar at the top
- Scroll Reveal animations (fade-in as you scroll)
- Loading spinner on page load
- Smooth scrolling
- Hover effects on cards and buttons
- Fully responsive design (mobile, tablet, desktop)
- **Language Translate** — English, Hindi (हिंदी) and Marathi (मराठी) using Google Translate
- **PWA (Progressive Web App)** — installable and works offline via a service worker
- **All buttons are working** — forms save to a Supabase database, "Find Now" opens Google Maps, scheme links open official portals

---

## Backend (Supabase)

The site uses a Supabase database to store form submissions. Three tables are created:

- `registrations` — student registration form data
- `donations` — donation form data
- `contact_messages` — contact form messages

All tables have Row Level Security (RLS) enabled with policies that allow public insert/select (since this is a no-auth public site).

---

## How to Run Locally

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

---

## How to Deploy

### Netlify
1. Go to [netlify.com](https://www.netlify.com/) and log in.
2. Connect your repository or drag-and-drop the built `dist/` folder.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Your site is live!

### Vercel
1. Go to [vercel.com](https://vercel.com/) and log in.
2. Import your repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**.

---

## PWA / Offline Mode

This website is a **Progressive Web App (PWA)**:
- You can **install** it on your phone or desktop (look for "Install app" in your browser menu).
- After visiting once, it works **offline** — the service worker (`sw.js`) caches the pages, styles, scripts and images.
- The `manifest.json` file defines the app name, icons and theme color.

---

## Replacing the Placeholders

- **Images:** Replace the JPG files in `images/` with your own photos. Keep the same file names, or update the `src` in `index.html`.
- **Contact details:** Update the email, phone and location in the Contact section of `index.html`.
- **Scheme links:** The scholarship/scheme cards link to official government portals. Update them if you want to link to state-specific pages.

---

## Technologies Used

- HTML5 (semantic tags)
- CSS3 (Flexbox, Grid, CSS variables, media queries)
- JavaScript ES Modules (no extra libraries except Supabase client)
- Supabase (database for forms)
- Service Worker + Web Manifest (PWA / offline mode)

---

## Credits

Sparsh Setu — bridging rural communities with care and compassion.
Educational and community use. Photos are real community outreach images.
