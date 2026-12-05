# Manastej website

The public marketing site for [manastej.com](https://www.manastej.com).

This branch ports the design from [`manastej/Manastej-website-new`](https://github.com/manastej/Manastej-website-new) (`index.html`) into this Next.js app so existing URLs, sitemap, robots and metadata still work. The quieter `planner-redesign.html` is kept for reference in `docs/source/` and is not shipped.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

| Path | Page in the source design |
| --- | --- |
| `/` | Home |
| `/for-teams` | For HR |
| `/individuals` | Mental wellness |
| `/therapists` | For therapists |
| `/privacy` | Privacy |
| `/team` | Team |
| `/blog` | Blog (new) |
| `/features` | Redirects to `/` (no Features page in the new design) |

CTAs still use `mailto:hello@manastej.com` (demo, sign in, waitlist) and `mailto:care@manastej.com` (founding therapist).
