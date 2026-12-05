# Manastej website

The public marketing site for [manastej.com](https://www.manastej.com).

The design comes from [`manastej/Manastej-website-new`](https://github.com/manastej/Manastej-website-new) (`index.html` at `8b45c57`), wrapped in Next.js. The quieter `planner-redesign.html` is in `docs/source/` and is not shipped.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

| Path | Page |
| --- | --- |
| `/` | Home, with a logo-only navbar (mark + “Manastej” wordmark) |

Former routes (`/for-teams`, `/individuals`, `/therapists`, `/team`, `/blog`, `/features`, `/privacy`) redirect to `/`. The source no longer has a Privacy page or footer link.

Demos go to `founder@manastej.com`. Waitlist and general mail go to `info@manastej.com`. Therapist applications open the public Google Form.
