# Gunaseelan's Personal Website

Source for [gunaseelan.dev](https://gunaseelan.dev), built with [Astro](https://astro.build).

## About

I'm Gunaseelan, a blockchain engineer building cross-chain infrastructure across Aptos, Solana,
and EVM. This site hosts my blog and information about my work.

## Project Structure

```text
├── public/               # Static assets (avatar, OG image, favicon, fonts)
├── src/
│   ├── assets/          # Icons and images used in components
│   ├── components/      # Reusable UI components
│   │   └── ui/          # React components
│   ├── content/         # Content collections
│   │   └── blog/        # Blog posts in Markdown (organized by year)
│   ├── layouts/         # Page layouts and templates
│   ├── pages/           # Routes and pages
│   ├── styles/          # Global styles and CSS
│   └── utils/           # Utility functions
├── astro.config.mjs     # Astro configuration
├── vercel.json          # Vercel deployment and CSP configuration
├── package.json         # Project dependencies and scripts
└── LICENSE              # MIT license (code)
```

## Commands

| Command            | Action                                      |
| :----------------- | :------------------------------------------ |
| `pnpm install`     | Installs dependencies                       |
| `pnpm run dev`     | Starts local dev server at `localhost:4321` |
| `pnpm run build`   | Build the production site to `./dist/`      |
| `pnpm run preview` | Preview the build locally, before deploying |
| `pnpm run check`   | Format check + lint                         |

## Deployment

Set up for deployment on Vercel. Connect the GitHub repository to Vercel and it will build and
deploy on push.

## License

- **Code**: [MIT License](LICENSE)
- **Blog posts**: [CC BY-NC 4.0](src/content/blog/LICENSE)

The resume and personal images are not covered and may not be reused.

## Special Thanks

Special thanks to [Sat Naing](https://github.com/satnaing) for the
[AstroPaper theme](https://astro-paper.pages.dev/), and to
[Peter Steinberger](https://github.com/steipete) whose site this layout is derived from.
