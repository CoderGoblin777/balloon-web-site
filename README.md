# Balloon Business Angular Website

A modern, mobile-first Angular website for a balloon decor business.

## Highlights

- Modern responsive landing page with polished glassmorphism cards
- Mobile-friendly sticky header with collapsible navigation
- Angular welcome balloon animation that runs once for new visitors
- RxJS-powered automatic picture slideshow
- Reactive mobile detection for slideshow layout behavior
- Feature-based Angular file structure
- Reusable shared components
- Accessible buttons, focus states, and reduced-motion support
- Strict TypeScript configuration

## Tech Stack

- Angular 17
- RxJS
- Angular Animations
- SCSS

## Project Structure

```text
src/
  app/
    core/
      models/
      services/
    features/
      home/
        components/
          contact-cta/
          gallery-slideshow/
          hero/
          services/
        home.component.*
    shared/
      components/
        floating-balloons/
        site-header/
    app.component.*
    app.config.ts
    app.routes.ts
  assets/
    images/
  main.ts
  styles.scss
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm start
```

Build for production:

```bash
npm run build
```

## Add Your Slideshow Images

Place your real photos inside:

```text
src/assets/images/
```

Then update the image paths in:

```text
src/app/core/services/slideshow.service.ts
```

Current placeholder paths:

```text
assets/images/balloon-setup-1.svg
assets/images/balloon-setup-2.svg
assets/images/balloon-setup-3.svg
```

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial Angular balloon business website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
