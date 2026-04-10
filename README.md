# Dany Advocate

A premium, modern personal website for **Dany**, a justice-driven lawyer whose practice is built on truth, courage, and advocacy for the oppressed.

## Brand Statement

**"Justice is not a profession. It is a calling."**

## Tech Stack

- Next.js (App Router)
- React
- Tailwind CSS
- TypeScript

## Key Features

- Cinematic hero section and premium dark design
- Story-driven About section
- Core values, practice areas, and testimonials
- Sticky navigation and smooth scrolling
- Scroll reveal animations
- Contact section with:
  - phone
  - email
  - office location
  - consultation form
  - prefilled WhatsApp message button

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Project Structure

- `app/` - app layout, page, and global styles
- `components/` - reusable UI sections and feature components
- `data/` - centralized editable content
- `utils/` - helper utilities (including WhatsApp opener)

## Contact Data

Contact details are centralized in `data/siteContent.ts` so updates reflect across all sections.
