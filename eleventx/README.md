# EleventX Landing Page

Landing page for EleventX, a free career-growth community for event professionals.
Built with React 18, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Run

```bash
npm install
npm run dev      # development server
npm run build    # production build in /dist
npm run preview  # preview the production build
```

## Required before deploying

Set the real WhatsApp community invite link in `src/config.js` (`JOIN_URL`). Every
"Join" button reads from this one value. No API keys or backend are needed.

## Structure

- `src/config.js` - WhatsApp invite link
- `src/data.js` - page copy lists
- `src/components/` - one component per section, plus `ui.jsx` (shared Reveal, Cta, Section, H2)

Motion respects the visitor's reduced-motion setting.
