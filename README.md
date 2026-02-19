# Peak Roofing Co. Website

A professional static website for Peak Roofing Co., built with **Astro**, **Tailwind CSS**, and **Sanity CMS**. Designed for deployment on Netlify.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Astro](https://astro.build/) v4 with TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v3 + CSS custom properties |
| CMS | [Sanity](https://www.sanity.io/) v3 |
| Deployment | [Netlify](https://www.netlify.com/) |
| Rich Text | [@portabletext/astro](https://github.com/portabletext/portabletext-astro) |

---

## Project Structure

```
/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   ├── SEO.astro
│   │   ├── HeroSection.astro
│   │   ├── ServiceCard.astro
│   │   └── BlogCard.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── lib/
│   │   └── sanity.ts      # Sanity client + TypeScript types + GROQ queries
│   ├── pages/
│   │   ├── index.astro    # Home page
│   │   ├── contact.astro  # Contact page
│   │   ├── services/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── styles/
│       └── global.css     # Design tokens + global styles
├── studio/                # Sanity Studio (CMS admin)
│   ├── schemas/
│   │   ├── index.ts
│   │   ├── blogPost.ts
│   │   └── service.ts
│   ├── sanity.config.ts
│   └── package.json
├── .env.example
└── astro.config.mjs
```

---

## Quick Start

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm, yarn, or pnpm
- A [Sanity account](https://www.sanity.io/) (free)

---

### 1. Install Astro site dependencies

From the **project root**:

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your Sanity project ID (see [Step 4](#4-set-up-sanity) below).

### 3. Run the Astro dev server

```bash
npm run dev
```

The site will be available at **http://localhost:4321**

> **Note:** The site works without a Sanity project configured — it renders with built-in fallback content for services. You only need Sanity set up to manage actual CMS content.

---

### 4. Set Up Sanity

#### Create a new Sanity project

```bash
cd studio
npm install
npx sanity init
```

During init, choose:
- **Create a new project**
- Give it a name (e.g., `peak-roofing-co`)
- Use the **default dataset** (`production`)
- When asked for a project template, choose **Clean project**

After init completes, Sanity will display your **Project ID**. Copy it.

#### Configure the project IDs

1. In the **project root**, open `.env` and set:
   ```
   PUBLIC_SANITY_PROJECT_ID=your_actual_project_id
   ```

2. In the **`/studio` folder**, create `.env`:
   ```
   SANITY_STUDIO_PROJECT_ID=your_actual_project_id
   SANITY_STUDIO_DATASET=production
   ```

3. Also update `src/lib/sanity.ts` — replace the fallback value:
   ```ts
   export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'YOUR_PROJECT_ID';
   ```
   Change `'YOUR_PROJECT_ID'` to your actual project ID.

#### Run the Sanity Studio

From the `/studio` folder:

```bash
npm run dev
```

The Studio will be available at **http://localhost:3333**

---

### 5. Add Content in Sanity Studio

1. Open the Studio at http://localhost:3333
2. Create **Services** first — add at least 3 with titles, slugs, descriptions, and icons (use emojis like 🏠 🔧 ⛈️)
3. Then create **Blog Posts** — add a title, slug, publishedAt date, excerpt, and body content
4. The Astro site will automatically pick up and display your content (refresh the browser)

---

## Building for Production

```bash
# From the project root
npm run build
```

Output is in the `dist/` folder. Preview the build locally:

```bash
npm run preview
```

---

## Deploying to Netlify

### Option A: Git-based deployment (recommended)

1. Push the project to a GitHub/GitLab repository
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**
3. Connect your repository
4. Set the build settings:
   - **Base directory:** *(leave empty)*
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Add environment variables in **Site settings → Environment variables**:
   - `PUBLIC_SANITY_PROJECT_ID` → your project ID
   - `PUBLIC_SANITY_DATASET` → `production`
6. Deploy!

### Option B: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Contact Form

The contact form uses **Netlify Forms** (via `data-netlify="true"`). This works automatically when deployed to Netlify — no backend needed. Form submissions appear in your Netlify dashboard under **Forms**.

---

## Deploying the Sanity Studio

From the `/studio` folder:

```bash
npm run deploy
```

This deploys the Studio to a Sanity-hosted URL (e.g., `https://your-project.sanity.studio`), which you can share with your content editors.

---

## What Needs to Be Filled In Manually

| Item | File | Instructions |
|---|---|---|
| Sanity Project ID | `.env` and `src/lib/sanity.ts` | Get from sanity.io/manage after creating project |
| Company phone number | `src/components/Navbar.astro`, `Footer.astro`, `contact.astro`, `index.astro` | Replace `(555) 123-4567` |
| Company email | `src/components/Footer.astro`, `contact.astro` | Replace `info@peakroofingco.com` |
| Company address | `Footer.astro`, `contact.astro`, `services/index.astro` | Replace placeholder address |
| Site URL | `.env` `SITE=` | Replace with actual production URL |
| Social media links | `Footer.astro` | Replace `#` hrefs with real profiles |
| OG/favicon image | `public/og-default.jpg`, `public/favicon.svg` | Add real images |
| City name in schema | `services/index.astro`, `services/[slug].astro`, `blog/[slug].astro` | Replace `"Your City"` in JSON-LD |

---

## Customizing the Design

Design tokens are defined as CSS custom properties in `src/styles/global.css`:

```css
:root {
  --color-primary: #B91C1C;    /* Deep red */
  --color-dark: #111827;       /* Dark gray */
  --color-muted: #6B7280;      /* Body text */
  --color-light: #F9FAFB;      /* Section backgrounds */
  --font-heading: Georgia, serif;
  --font-body: 'Inter', sans-serif;
}
```

Change these values to restyle the entire site.

---

## Commands Reference

| Command | Location | Description |
|---|---|---|
| `npm run dev` | Root | Start Astro dev server |
| `npm run build` | Root | Build for production |
| `npm run preview` | Root | Preview production build |
| `npm run dev` | `/studio` | Start Sanity Studio |
| `npm run deploy` | `/studio` | Deploy Studio to sanity.io |
| `npm run build` | `/studio` | Build Studio locally |
