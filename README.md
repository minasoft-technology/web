# Minasoft Technoliji Corporate Website

A bilingual (English/Turkish) SEO-optimized corporate website showcasing Minasoft's healthcare technology solutions.

## Features

- ✅ **Bilingual Support**: English and Turkish with automatic language detection
- ✅ **SEO Optimized**: Static site generation with meta tags and sitemap
- ✅ **Modern Stack**: Nuxt 3, Vue 3, Tailwind CSS 4, TypeScript
- ✅ **Responsive Design**: Mobile-first approach with Nuxt UI components
- ✅ **Product Showcase**: Detailed pages for all solutions (ZenPACS, EdgeServer, ZenViewer, GoHappy, etc.)
- ✅ **Performance**: Optimized images, fonts, and static generation

## Tech Stack

- **Framework**: Nuxt 3
- **UI**: Nuxt UI + Tailwind CSS 4
- **Internationalization**: @nuxtjs/i18n
- **SEO**: @nuxtjs/seo
- **Fonts**: @nuxt/fonts (Google Fonts - Inter)
- **Images**: @nuxt/image
- **TypeScript**: Full type safety

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Type checking
pnpm run typecheck

# Lint
pnpm run lint

# Build for production
pnpm run build

# Generate static site
pnpm run generate

# Preview production build
pnpm run preview
```

## Project Structure

```
minasoft-web/
├── assets/css/          # Global styles
├── lang/                # i18n translations
│   ├── en.json         # English translations
│   └── tr.json         # Turkish translations
├── layouts/             # Layout components
│   └── default.vue     # Default layout with header/footer
├── pages/               # Routes
│   ├── index.vue       # Homepage
│   ├── about.vue       # About page
│   ├── contact.vue     # Contact page
│   └── products/       # Products section
│       ├── index.vue           # Products overview
│       ├── zenpacs.vue         # ZenPACS details
│       ├── edgeserver.vue      # EdgeServer details
│       ├── viewer.vue          # ZenViewer details
│       ├── gohappy.vue         # GoHappy details
│       ├── gordionhub.vue      # GordionHub details
│       └── gordionweb.vue      # GordionWeb details
├── app.vue              # Root component
├── nuxt.config.ts       # Nuxt configuration
└── package.json         # Dependencies
```

## Products

The website showcases the following Minasoft products:

1. **ZenPACS** - Complete Medical Imaging Platform
2. **EdgeServer** - High-Performance DICOM Edge Server
3. **ZenViewer** - Professional DICOM Viewer
4. **GoHappy** - HL7 v2.x Library for Go
5. **GordionHub API** - Backend API Server
6. **GordionWeb** - Frontend Web Application

## SEO Features

- Server-side rendering (SSR)
- Static site generation
- Meta tags optimization
- Sitemap generation
- Structured data
- Open Graph tags
- Twitter Card tags
- Language alternate links

## Deployment

```bash
# Generate static site
pnpm run generate

# Output will be in .output/public
# Deploy to any static hosting provider
```

## License

Copyright © 2024 Minasoft Technoliji. All rights reserved.
