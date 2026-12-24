# mroy.me

Source for [mroy.me](https://mroy.me), a personal site and writing archive built with Astro.

## Stack

- Astro with the Cloudflare adapter
- Markdown and MDX content collections
- Shiki syntax highlighting with Kanagawa Lotus and Dragon themes
- Local IBM Plex Serif and Lilex fonts
- RSS, sitemap, robots.txt, and canonical metadata
- Build-time Mermaid diagrams in Markdown and MDX

## Local development

Requires Node.js `>=22.23.4` and pnpm.

| Command               | Description                                              |
| --------------------- | -------------------------------------------------------- |
| `pnpm install`        | Install dependencies.                                    |
| `pnpm dev`            | Start the development server at `http://localhost:4321`. |
| `pnpm build`          | Create a production build in `.cloudflare/output/v1/`.   |
| `pnpm typecheck`      | Type-check Astro components and project code.            |
| `pnpm run deploy`     | Build and deploy to Cloudflare Workers.                  |
| `pnpm preview`        | Serve the production build locally.                      |
| `pnpm generate-types` | Regenerate Cloudflare Worker types.                      |

## Writing

Posts live in [`src/content/blog/`](src/content/blog/) as Markdown or MDX files. Each requires this frontmatter:

```yaml
---
title: A post title
description: A concise summary
pubDate: 2026-08-04
updatedDate: 2026-08-05 # Optional
heroImage: ./image.png # Optional
---
```

To include a table of contents, add a `## Table of contents` heading. It is populated from headings through level three. Use a `mermaid` code fence for diagrams.

## Structure

```text
src/
  assets/fonts/       Local font files
  components/         Shared site components
  content/blog/       Markdown and MDX posts
  pages/              Site routes, RSS, robots.txt, and 404 page
  styles/             Global styles
astro.config.ts       Astro, Markdown, font, and adapter configuration
cloudflare.config.ts  Cloudflare Workers configuration
```

## Deployment

The Cloudflare adapter writes the site to `.cloudflare/output/v1/`. To build and deploy to production from your machine, run `pnpm run deploy`.

Cloudflare Workers Builds uses the following commands.

| Setting                         | Command                                              |
| ------------------------------- | ---------------------------------------------------- |
| Build command                   | `pnpm exec playwright install chromium && pnpm build` |
| Deploy command (main)           | `pnpm exec cf deploy --prebuilt`                      |
| Version command (pull requests) | `pnpm exec cf workers versions create --prebuilt`      |

Chromium renders Mermaid diagrams during the build. Both upload commands reuse that build. The version command uploads a Worker version for preview without changing production traffic.

## License

Source code in this repository is licensed under the [MIT License](LICENSE).
Blog posts, essays, images, and other non-code content are licensed under the
[Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License](CONTENT_LICENSE.md)
unless otherwise noted.
