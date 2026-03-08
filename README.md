# Sara Portfolio

A modern, responsive portfolio website built with React, Vite, Tailwind CSS v4, Framer Motion, and React Router.

This project showcases profile details, skills, projects, resume highlights, certifications, and contact details from a single JSON data source.

## Highlights

- Premium UI with dark and light mode support
- Smooth page transitions and scroll reveal animations
- Animated hero section with styled name and loading effect
- Data-driven content from `public/portfolio.json`
- Dedicated pages for Home, About, Projects, Resume, Hire Me, and Contact
- Reusable components for navbar, footer, cards, and theme toggling

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- Framer Motion
- React Router DOM
- Lucide React icons

## Project Structure

```text
portfolio/
  public/
    portfolio.json           # Main content/data source
    hero-girl.png            # Hero image
    3d/                      # Optional 3D/static hero assets
  src/
    components/              # Reusable UI components
    context/                 # Theme and portfolio data providers
    pages/                   # Route pages
    assets/                  # Local assets (if needed)
    App.jsx                  # App shell and routing
    main.jsx                 # Entry point
    index.css                # Global styles and design tokens
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## Scripts

- `npm run dev` - Start local development server
- `npm run build` - Create production build
- `npm run preview` - Preview built app locally
- `npm run lint` - Run ESLint

## Content Management

All core portfolio content is managed from:

- `public/portfolio.json`

You can update:

- Profile info (`name`, `title`, `email`, links, resume URL)
- Hero image path (`hero3dGirl`)
- About details, education, experience, certifications, hobbies
- Skills by category
- Projects list

## Theme Support

Dark/light mode is handled through `ThemeContext` and persisted in `localStorage`.

- Toggle theme from navbar
- Theme preference is remembered between visits

## Customization Notes

- Hero image source is currently JSON-driven (`profile.hero3dGirl`)
- Home page is intentionally preview-style (limited items with “See more” links)
- Animation behavior is powered by Framer Motion and reusable reveal wrappers

## Deployment

This is a static front-end app and can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

Standard workflow:

1. Run `npm run build`
2. Deploy the generated `dist/` directory

## Author

Sara Soni

- GitHub: https://github.com/sara-soni
- LeetCode: https://leetcode.com/u/sarasoni68/
