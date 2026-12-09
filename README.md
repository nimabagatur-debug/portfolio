# T Jasen: Portfolio

Personal portfolio for a Senior IP & Networking Engineer.
Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Edit the content

All text lives in **`content/site.ts`**. You do not need to touch the components.

- Text in `[square brackets]` is a placeholder. The site shows it with a dashed underline so you can spot what still needs filling in. Replace the brackets with real text.
- `site.url`: set this to your real domain after deploying (used for SEO and the sitemap).
- `site.email`, `site.linkedin`, `site.phone`: your contact details.
- `site.formEndpoint`: leave it empty and the contact form opens the visitor's email app. To receive messages directly, create a free form at formspree.io and paste its URL here.
- `projectFilters`: the technology buttons above the project cards.
- **CV:** replace `public/cv.pdf` with your own PDF and keep the same file name.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Keep the defaults (Framework: Next.js) and press **Deploy**.
4. Copy the Vercel URL into `site.url` and push again.

## Structure

```
app/            layout (SEO metadata, JSON-LD), page, sitemap, robots, icon
components/     Hero, About (+ timeline), Expertise, Topology, Projects,
                Credentials, Contact, Header, ThemeToggle, NetworkCanvas
content/site.ts all editable content
public/cv.pdf   downloadable CV
```

## Features

- Animated network-topology background that reacts to the pointer. It pauses when off-screen and respects reduced-motion settings.
- Interactive topology: pick two endpoints and cut a fiber to see traffic reroute onto the shortest surviving path.
- A line-card view of the skill layers (Operations, IP, Vendors, Optical).
- A career timeline that lights up as you scroll.
- Project filtering by technology.
- Dark and light modes (dark is the default).
- Accessible: skip link, keyboard-operable controls, visible focus rings and ARIA labels.
