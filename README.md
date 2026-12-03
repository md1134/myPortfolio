# myPortfolio

The portfolio website of Blessing M. Yabe: projects, skills, experience and contact details.

Built with Next.js, TypeScript, Tailwind CSS and Lucide icons. It is fully static, with no database or login.

## Run it

```bash
npm install
npm run dev       # http://localhost:3000, shows "To add" reminders
npm run build     # production build, reminders hidden
```

Other checks: `npm run lint`, `npm run typecheck`, `npm run format:check`. GitHub runs these and the build on every push.

`npm run check:content` lists what is still missing before launch (needs Node 22.18 or newer).

## Edit the content

| What                                               | Where                 |
| -------------------------------------------------- | --------------------- |
| Name, headline, email, GitHub, LinkedIn, CV        | `content/site.ts`     |
| Case studies                                       | `content/projects.ts` |
| About, education, skills, experience               | `content/profile.ts`  |
| CV (public/cv.pdf), optional photo and screenshots | `public/`             |
| Colours and fonts                                  | `styles/globals.css`  |

Empty fields and sections are hidden on the live site. Each project's `toAdd` list records what is still missing.

## Before launch

- [ ] Confirm every statement, including skills and education status
- [ ] Get permission to publish the RTSA content, and check team materials with teammates
- [ ] Add professional email, LinkedIn URL and CV (`public/cv.pdf`, then set `cv: "/cv.pdf"`)
- [ ] Complete at least three case studies, with screenshots and links
- [ ] State your individual contribution to the Luanshya project and AgriPal
- [ ] Test the live site on a phone and a desktop browser

## Content rules

- Claim only what can be evidenced: no invented users, metrics or deployments.
- Keep team results separate from individual work.
- Do not present Mvula as a hackathon winner.
- Label concepts and planned features as such.
- Never commit secrets, personal records or confidential documents.

## Deploy

Import this repository in Vercel and keep the default Next.js settings. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` to it.
