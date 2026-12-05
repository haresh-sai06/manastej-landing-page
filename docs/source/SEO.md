# Manastej SEO: what is done and what is left

This applies the Manastej SEO, Blog & Logo Implementation Pack to this site without changing the design. Rankings for mental-health searches are earned over 6 to 12 months through trust and links. This file covers what the site itself controls, and lists the off-site work that has to happen too.

## Done in this site

### Head of the page (`index.html`)

- **Title:** "Manastej | Corporate Mental Wellness Platform India".
- **Description:** "Manastej finds workplace burnout from real work, not surveys, and gives every employee private therapy and peer support..."
- **Canonical:** `https://www.manastej.com/`.
- **Other tags:** `robots`, `theme-color`, `author`, and `lang="en-IN"`.
- **Icons:** `assets/favicon-32.png`, `assets/icon-180.png` (Apple), `assets/icon-512.png`.
- **Social sharing:** Open Graph and Twitter card tags, with a 1200×630 image at `assets/og-manastej.jpg`.

### Structured data (JSON-LD, in the head)

- **Organization:** name, logo, the info@ email and phone, contact points for support (info@), demos (founder@) and HR (hr@), and the Instagram profile.
- **WebSite.**
- **SoftwareApplication:** no price is claimed, because there is no free plan.
- **FAQPage:** the five Home page questions, word for word as shown on the page.
- **BlogPosting:** the "I'm just tired" campaign article.

### Titles and descriptions for each page

Moving between pages updates the browser title, meta description and sharing tags:

| Page | Title |
|---|---|
| Home | Manastej \| Corporate Mental Wellness Platform India |
| For HR | Employee Burnout Platform for HR & CHROs \| Manastej |
| Mental wellness | Online Therapy in India \| Talk to a Psychologist \| Manastej |
| Therapists | Join as a Therapist Online in India \| Manastej Care Network |
| Team | About Manastej \| The Team Behind the Platform |
| Blog | Manastej Blog \| Workplace Burnout & Mental Wellness |

### Already in place

- Each page has exactly one H1.
- Every image has alt text.
- The logo sits top-left beside the wordmark.
- Blog is linked from the menu and the footer.
- Internal links use descriptive text.

### Crawling

- `robots.txt` allows crawling and points to the sitemap.
- `sitemap.xml` lists the site.

## Important limit of this one-file version

All six pages live in one file and switch with `#page:` links. Google treats everything after `#` as the same URL. So Google sees one page, with the Home title and description. The per-page titles above help visitors and browser tabs, but they do not give each page its own search result.

To rank For HR, Mental wellness, Therapists, Blog and each article separately, each one needs its own real address: `/for-teams`, `/individuals`, `/therapists`, `/team`, `/blog` and `/blog/<slug>`. On the live Next.js site that means one route per page.

- Use the titles and descriptions in the table above for each route.
- Give each route its own canonical URL.
- Add every route to `sitemap.xml`.

## Not done on purpose

- **MedicalWebPage schema and the "Medically reviewed by" line.** These need a real Clinical Lead's name and RCI registration number. Publishing a placeholder or an invented reviewer would break Google's health-content rules and could mislead people. Add both once the Clinical Lead is named.
- **`reviewedBy` on blog posts.** The same applies.

## Before publishing

- **Image paths:** the sharing image, the logo in the schema and the canonical assume the site is served at `https://www.manastej.com/` with the `assets/` folder at the root. If it is served elsewhere, update those URLs.
- **McKinsey figure:** check the McKinsey Health Institute figure cited in the blog article against the original report.

## Off-site steps (this is what moves rankings)

1. **This week:**
   - Verify the domain in Google Search Console and Bing Webmaster Tools, and submit `sitemap.xml` in both.
   - Create a Google Business Profile as a mental health service.
2. **Next 2 weeks:** name an RCI-registered Clinical Lead, then add the reviewer line and MedicalWebPage schema to the Mental wellness page and every care article.
3. **Next 30 days:** publish five psychologist-reviewed articles of 900 to 1,500 words each, with links to the product pages:
   - Signs of workplace burnout and what actually fixes it
   - How to help an employee struggling with anxiety (for managers)
   - Does corporate wellness have ROI? The honest answer
   - Online therapy in India: how it works, what it costs
   - VUCA and employee burnout: measuring pressure without surveys
4. **Next 60 to 90 days:** earn links from trusted sites:
   - Guest posts with SHRM India, NHRDN, People Matters and YourStory, built around the ROI article.
   - Pilots or guest lectures with TISS, XLRI and IIM HR and psychology departments.
   - Listings in mental-health directories.
5. **Ongoing:**
   - Track keyword positions and indexed pages monthly in Search Console.
   - Turn each campaign reel into a short, searchable blog post with the same hook and hashtag.
