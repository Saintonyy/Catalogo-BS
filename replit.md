# Bold Star

A modern e-commerce and brand hub web application with a technical, minimalist "operative" aesthetic.

## Tech Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 4.0
- **Routing:** React Router DOM v7
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Package Manager:** npm

## Project Structure

```
src/
  App.tsx           - Main app with routing
  main.tsx          - Entry point
  index.css         - Global styles + Tailwind
  components/
    layout/         - Header, Layout components
    ui/             - Button, Card, QuickViewModal
  pages/            - Route components (Home, Archive, Drops, Cart, etc.)
  context/          - CartContext for shopping cart state
```

## Development

```bash
npm install
npm run dev       # Starts dev server on port 5000
npm run build     # Production build to dist/
npm run lint      # TypeScript type check
```

## Environment Variables

- `GEMINI_API_KEY` - Google Gemini AI API key (optional)
- `APP_URL` - The hosted URL (optional)

See `.env.example` for reference.

## Deployment

Configured as a static site deployment:
- Build command: `npm run build`
- Public directory: `dist/`
