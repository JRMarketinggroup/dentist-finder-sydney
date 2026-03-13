# Dentists Sydney — dentistssydney.com.au

SEO-optimised, multi-page static website for dental lead generation across Sydney suburbs. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 14** (App Router) with TypeScript
- **Tailwind CSS** for styling
- **Static Site Generation (SSG)** — all 300+ suburb pages pre-rendered at build time
- **next-sitemap** for automatic sitemap.xml and robots.txt generation

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build
```

The production build outputs to the `out/` directory as a fully static site.

## Project Structure

```
app/
  page.tsx                    # Homepage
  layout.tsx                  # Root layout with Header/Footer
  dentist/[suburb]/page.tsx   # Suburb page template (300+ pages)
  contact/page.tsx            # Contact page
  about/page.tsx              # About page
  privacy/page.tsx            # Privacy policy
  terms/page.tsx              # Terms of service
components/
  Header.tsx                  # Sticky header with navigation
  Footer.tsx                  # Footer with disclaimer
  LeadForm.tsx                # Lead capture form (inline + modal)
  FAQAccordion.tsx            # Collapsible FAQ section
  ServiceCard.tsx             # Service display card
  SuburbHero.tsx              # Suburb page hero section
  BreadcrumbNav.tsx           # Breadcrumb navigation
lib/
  suburbs.ts                  # Suburb data, slugs, regions
  content-generator.ts        # Template-based content generation
```

## Adding Form Handling

The lead capture form currently logs submissions to `console.log`. To connect it to a real backend:

### Option 1: Formspree
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form and get your form ID
3. In `components/LeadForm.tsx`, replace the `handleSubmit` function:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  setSubmitted(true);
};
```

### Option 2: Custom Webhook
Replace the `handleSubmit` with a fetch call to your own API endpoint or webhook URL.

### Option 3: EmailJS
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Install: `npm install @emailjs/browser`
3. Configure with your service ID, template ID, and public key

## Deploying to Vercel

1. Push this repo to GitHub
2. Import the project in [vercel.com](https://vercel.com)
3. Vercel auto-detects Next.js — no configuration needed
4. Add your custom domain `dentistssydney.com.au` in Vercel's domain settings

### Static Export Deployment

If deploying to a non-Vercel host (Netlify, S3, etc.):
```bash
npm run build
# Upload the `out/` directory to your hosting provider
```

## Adding New Suburbs

1. Add the suburb name to the `rawSuburbs` array in `lib/suburbs.ts`
2. Add it to the appropriate region in the `regionMap` object
3. Rebuild — the new suburb page is automatically generated

## SEO Features

- Unique meta titles and descriptions per suburb
- JSON-LD structured data (LocalBusiness + FAQPage schema)
- Auto-generated sitemap.xml and robots.txt
- Canonical URLs on all pages
- Open Graph tags
- Breadcrumb navigation
- Internal linking between related suburb pages
- H1 > H2 > H3 heading hierarchy
- Semantic HTML with ARIA labels
