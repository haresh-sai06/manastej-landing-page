# Manastej website

The public marketing site for [manastej.com](https://www.manastej.com).

The design comes from [`manastej/Manastej-website-new`](https://github.com/manastej/Manastej-website-new) (`index.html`), wrapped in Next.js. The quieter `planner-redesign.html` is in `docs/source/` and is not shipped.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

| Path | Page |
| --- | --- |
| `/` | Home (no top navbar) |
| `/privacy` | Privacy (linked from the footer) |

Former routes (`/for-teams`, `/individuals`, `/therapists`, `/team`, `/blog`, `/features`) redirect to `/`.

CTAs use `mailto:hello@manastej.com` (demo, sign in, waitlist) and `mailto:care@manastej.com` (founding therapist).
