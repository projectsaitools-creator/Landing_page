# SH Technologies - Landing Page

A modern, responsive landing page for SH Technologies, providing academic project services for B.Tech and M.Tech students.

## Features

- 🎓 **Academic Projects Catalog** - Browse projects by degree, branch, and domain
- 🔍 **Advanced Filtering** - Filter projects by degree (B.Tech/M.Tech), branch (CSE/IT/ECE/EEE/ME/Civil), and domain (AI/ML, IoT, Web, etc.)
- 📱 **Responsive Design** - Beautiful UI that works on all devices
- 🎨 **Modern UI** - Built with Tailwind CSS and Lucide icons
- ⚡ **Fast Performance** - Next.js 14 with App Router

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main landing page component
│   └── globals.css      # Global styles with Tailwind
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## Features Overview

### Home View
- Hero section with compelling headline
- Two main service cards: Academic Projects and Software Services
- Services section highlighting three key offerings
- Contact form for enquiries

### Projects View
- Search bar for finding specific projects
- Filter sidebar with Degree, Branch, and Domain filters
- Project cards with details and "View Details" CTA
- Reset filters functionality

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Deploy to Other Platforms

This Next.js app can be deployed to any platform that supports Node.js:
- Railway
- Render
- AWS Amplify
- Netlify
- DigitalOcean App Platform

## Customization

### Adding More Projects

Edit the `PROJECTS` array in `app/page.tsx`:

```typescript
const PROJECTS = [
  { title: "Your Project", degree: "btech", branch: "cse", subdomain: "ai-ml" },
  // Add more...
];
```

### Adding New Branches or Domains

Edit the `BRANCHES` or `SUBDOMAINS` arrays in `app/page.tsx`.

### Styling

All styles use Tailwind CSS. Modify classes directly in the components or extend the theme in `tailwind.config.ts`.

## License

This project is private and proprietary.

---

© 2025 SH Technologies • Academic Projects & Software Services

