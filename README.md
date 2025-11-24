# Online Food Ordering System

A modern React-based front-end application for ordering food online.

## Features

- Browse restaurants
- View restaurant menus
- Add items to cart
- Manage cart quantities
- Checkout process
- Responsive design

## Tech Stack

- React 18
- Vite
- TailwindCSS
- React Router DOM
- Context API

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

### Deploy to Vercel

This project is configured for easy deployment on Vercel.

#### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

#### Option 2: Deploy via GitHub

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect the Vite configuration
4. Click "Deploy"

The project is pre-configured with:
- Build command: `npm run build`
- Output directory: `dist`
- SPA routing support (all routes redirect to index.html)


