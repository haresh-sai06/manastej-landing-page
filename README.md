# Manastej website

The public marketing site for [manastej.com](https://www.manastej.com).

The design comes from [`manastej/Manastej-website-new`](https://github.com/manastej/Manastej-website-new) (`index.html` at `8111bf6`), wrapped in Next.js so each source page is a real route. The quieter `planner-redesign.html` is in `docs/source/` and is not shipped.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

| Path | Source page |
| --- | --- |
| `/` | Home |
| `/wellness` | Mental wellness |
| `/for-hr` | For HR |
| `/therapists` | For therapists |
| `/team` | Team |
| `/blog` | Blog |

The source has no Privacy page. Legacy URLs `/privacy` and `/features` redirect to `/`; `/for-teams` goes to `/for-hr` and `/individuals` to `/wellness`.

Demos go to `founder@manastej.com`. Sign in and the waitlist use `info@manastej.com`. Therapist applications open the public Google Form.
