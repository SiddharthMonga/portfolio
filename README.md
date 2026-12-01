# siddharthmonga.com

The portfolio of Siddharth Monga, product designer and design technologist.

Designed in Figma, built with [Claude Code](https://claude.com/claude-code). Every design decision, and the options I didn't pick, is recorded in the project handbook.

## Stack

- Next.js (App Router) and Tailwind CSS
- Geist and Geist Mono, self-hosted; Caveat for build-log margin notes
- Deployed on Vercel. Every push to `main` goes live automatically.

## Editing content

All project text lives in `src/content/projects.ts`. Anything written as `todo("...")` shows on the site as a dashed "To fill" note, so unwritten content is never presented as real.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
