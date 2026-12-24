# EleventX landing page

Run `npm ci`, then `npm run dev`. Build with `npm run build` and preview with `npm run preview`.

## Launch setup

Set these public Vite variables in .env.local or the build environment and rebuild. Never include secrets.

- VITE_WHATSAPP_INVITE — full WhatsApp community invitation. The fallback only opens the WhatsApp domain.
- VITE_INTRO_YOUTUBE_ID — 11-character introduction video ID. The player loads on request.
- VITE_ANALYTICS_PATH — optional same-origin POST path for page_view and join_click.
- VITE_ADS_PATH — optional same-origin POST path for join_click.

Provide actual collector routes separately. Both purposes are off by default. Configuring a route exposes its opt-in checkbox under footer privacy preferences. Events send JSON with event and section fields. Clicks indicate intent only. Test consent, withdrawal, endpoint delivery and provider configuration before launch.

Add founder name, approved bio and photo path in src/config.js. Confirm tagline, masterclass topics and brand styling before publishing.
