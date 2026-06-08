# SVVMHHS - Sri Venkateshwara Vidya Mandir Higher Secondary School

A modern, professional marketing website for SVVMHHS, built with Next.js, TypeScript, and Tailwind CSS.

## Overview

This website showcases SVVMHHS's academic programs, admissions process, fee structure, and provides an inquiry form for prospective parents. The site emphasizes transparency, proven results, and a commitment to educational excellence spanning over 20 years.

## Features

- **Single-page application** with smooth anchor scrolling
- **Responsive design** optimized for mobile, tablet, and desktop
- **Fixed navigation** with mobile menu
- **Hero section** with gradient background and key statistics
- **Academic Programs** showcase for Primary, Middle, and Senior Secondary levels
- **Transparent Admissions** process with step-by-step guidance
- **Clear Fee Structure** with all-inclusive pricing
- **About Section** highlighting 20 years of educational excellence
- **News & Events** featuring recent achievements and announcements
- **Contact Form** for admissions inquiries with detailed contact information
- **Professional Footer** with quick links

## Tech Stack

- **Framework:** Next.js 13.5 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui + Radix UI
- **Icons:** Lucide React
- **Fonts:** Crimson Text (headings), Inter (body)

## Design System

### Color Palette

- **Primary (Deep Navy):** `#1B3B5F` - Headings, navigation, trust anchor
- **Secondary (Medium Navy):** `#2C5282` - Section accents, borders
- **Accent (Refined Gold):** `#C49B3C` - CTA buttons, highlights, achievement badges
- **Background:** `#FFFFFF` - Clean white
- **Surface:** `#F8F9FA` - Light gray for alternate sections and cards
- **Text:** `#1A202C` - Near-black body copy
- **Text Muted:** `#718096` - Medium gray for captions and meta info
- **Border:** `#E2E8F0` - Light border for cards and dividers

### Typography

- **Headings:** Crimson Text, font-weight 600
- **Body:** Inter, font-weight 400, font-weight 500 for emphasis
- **Scale:**
  - Hero h1: text-5xl md:text-6xl lg:text-7xl
  - Section h2: text-3xl md:text-4xl lg:text-5xl
  - Card h3: text-xl md:text-2xl
  - Body: text-base md:text-lg
  - Small: text-sm

## Project Structure

```
├── app/
│   ├── globals.css         # Global styles and CSS variables
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Main landing page with all sections
├── components/
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── siteContent.ts      # Centralized content (typed)
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Content Management

All website content is centralized in `lib/siteContent.ts` as a typed constant. To update content:

1. Open `lib/siteContent.ts`
2. Modify the relevant section (hero, academicPrograms, admissions, etc.)
3. Changes will automatically reflect across the site

## Page Sections

1. **Navigation** - Fixed header with logo and anchor links
2. **Hero (#home)** - Headline, CTA buttons, and statistics bar
3. **Academic Programs (#programs)** - Three-column grid showcasing education levels
4. **Admissions & Fees (#admissions)** - Process steps and fee structure
5. **About SVVMHHS (#about)** - History, values, and track record
6. **News & Events (#news)** - Recent achievements and announcements
7. **Contact & Inquire (#contact)** - Inquiry form and contact details
8. **Footer** - School description and quick links

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

This project is optimized for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect Next.js and configure build settings
3. Deploy with one click

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- Server-side rendering with Next.js
- Optimized fonts with next/font
- Responsive images
- Smooth scroll behavior
- CSS-only animations for better performance

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliant with WCAG 2.1 AA
- Focus states on interactive elements

## License

© 2024 SVVMHHS. All rights reserved.

---

**Contact:** admissions@svvmhhs.edu.in  
**Phone:** +91 80 1234 5678  
**WhatsApp:** +91 98765 43210
