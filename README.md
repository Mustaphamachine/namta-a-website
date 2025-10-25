# Namta AI Website

A modern, professional AI company website built with Next.js and Tailwind CSS.

## Features

- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **SEO Optimized**: Meta tags and structured content for search engines
- **Fast Performance**: Built with Next.js for optimal loading speeds
- **Accessible**: Following web accessibility best practices

## Pages

- **Home**: Hero section with company overview and service preview
- **Services**: Detailed information about AI solutions
- **About**: Company mission, values, and expertise
- **Contact**: Contact form and company information

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- React 18

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Footer.tsx
│   └── ServiceCard.tsx
├── pages/
│   ├── index.tsx (Home)
│   ├── services.tsx
│   ├── about.tsx
│   ├── contact.tsx
│   └── _app.tsx
├── styles/
│   └── globals.css
├── public/
│   └── images/
│       ├── bg.jpg
│       └── logo.png
└── tailwind.config.js
```

## Customization

The website uses a custom color palette with electric blue (#3B82F6) as the primary accent color. You can modify the colors in `tailwind.config.js` and update the content in each page component.

## Deployment

This project can be deployed on Vercel, Netlify, or any other platform that supports Next.js applications.
