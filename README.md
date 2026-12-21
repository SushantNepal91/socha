# Socha IT Solutions — Website

A Next.js App Router website for Socha IT Solutions, built with TypeScript, Tailwind CSS, and a small Node.js email endpoint.

## Included

- Mixed visual direction: light editorial sections + dark hero/footer.
- Home, Projects, Project details, Services, About, and Contact pages.
- Project cards driven from `src/data/projects.ts`.
- Local project artwork in `public/projects/`.
- Contact form posts to `/api/inquiry`; SMTP credentials stay on the server.
- SEO metadata and responsive layouts.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The site can be previewed without SMTP configuration. The inquiry endpoint will return a configuration message until SMTP values are added.

## Configure inquiry email

Set these values in `.env.local` for local development and in your hosting provider's environment-variable settings for production:

```env
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-username
SMTP_PASSWORD=your-smtp-password
INQUIRY_TO_EMAIL=hello@sochanp.com
INQUIRY_FROM_EMAIL=website@sochanp.com
```

Use an SMTP mailbox or transactional email provider that is authorized to send from the `INQUIRY_FROM_EMAIL` domain. Do not commit `.env.local` or expose credentials in frontend code.

## Add a project

1. Create a folder under `public/projects/`, for example `public/projects/my-project/`.
2. Add a cover image, for example `cover.webp`.
3. Open `src/data/projects.ts` and add an object:

```ts
{
  slug: "my-project",
  title: "My Project",
  category: "Web application",
  status: "Demo", // "Live", "Demo", or "In development"
  description: "A short summary for the project card.",
  longDescription: "A fuller description for the project detail page.",
  image: "/projects/my-project/cover.webp",
  technologies: ["Next.js", "TypeScript"],
  url: "https://example.com", // optional; omit for an unpublished demo
  featured: true,
  year: "2026"
}
```

4. Set `featured: true` to show it on the homepage.
5. Commit and deploy. The project list and detail page are generated from this file.

For a demo with no public URL, omit `url`. The project detail page will show that a public demo link is not available yet. If you have a local demo route, you can link to it by setting `url` to that route after creating the route.

## Deploy

1. Push this project to a GitHub repository.
2. Import the repository into a Next.js-compatible host (for example, Vercel).
3. Add the SMTP environment variables in the host dashboard.
4. Connect `sochanp.com` and verify the DNS records requested by the host.
5. Deploy and test the contact form from the live domain.

The project data and image assets are part of the repository. This starter does not include a browser-based admin uploader or database.

## Production notes

- The included in-memory rate limiter is a lightweight baseline. On serverless or multi-instance hosting, replace it with a shared rate limiter such as Redis/Upstash.
- Add a privacy policy and confirm the correct company email, contact details, legal information, and project descriptions before launch.
- The project descriptions and generated SVG artwork are starter content; replace them with approved screenshots and verified case-study details.
- Run `npm run typecheck` and `npm run build` before production deployment.
