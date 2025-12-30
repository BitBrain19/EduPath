# EduPath Consultancy Website
websitlink - https://edupath12.netlify.app/

A modern, fully responsive Next.js website for EduPath Consultancy - Nepal's trusted education consultancy.

## Features

- 🎨 **Modern Design**: Clean, professional, and visually appealing UI
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ✨ **Smooth Animations**: Powered by Framer Motion for engaging user experience
- 🚀 **Performance Optimized**: Next.js 14 with Image optimization
- 🎯 **SEO Friendly**: Meta tags and Open Graph support
- 🌐 **Multiple Pages**: Home, About, Services, Countries, Contact, Free Counseling

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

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
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── countries/         # Countries page
│   ├── contact/          # Contact page
│   ├── free-counseling/  # Free counseling page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── sections/         # Page sections
│   ├── Navbar.tsx        # Navigation bar
│   ├── Footer.tsx        # Footer component
│   └── WhatsAppFloat.tsx # WhatsApp floating button
└── public/               # Static assets
```

## Pages

- **Home** (`/`) - Hero section, study destinations, services, testimonials
- **About** (`/about`) - Company history, mission, vision, team
- **Services** (`/services`) - Detailed service offerings
- **Countries** (`/countries`) - Study destination information
- **Contact** (`/contact`) - Contact form and information
- **Free Counseling** (`/free-counseling`) - Consultation booking form

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:
- Primary colors: Blue shades
- Secondary colors: Green shades

### Content

Update content in respective component files:
- Country information: `components/sections/countries/CountriesGrid.tsx`
- Services: `components/sections/services/ServicesList.tsx`
- Team members: `components/sections/about/Team.tsx`

### Images

Replace placeholder images with your own:
- Update image URLs in component files
- Add images to `public/` directory for local images

## Features Implemented

✅ Responsive navigation with mobile menu
✅ Smooth scroll animations
✅ Animated counters for statistics
✅ Interactive forms with validation
✅ Google Maps integration
✅ WhatsApp integration
✅ Social media links
✅ SEO optimization
✅ Image optimization with next/image

## Contact Information

- **Address**: Putalisadak, Kathmandu 44600, Nepal
- **Phone**: +977 985-1234567
- **Email**: info@edupath.com.np

## License

This project is private and proprietary.

## Support

For support, email info@edupath.com.np or call +977 985-1234567

