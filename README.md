# Oscah Juma — portfolio

Static Next.js site. All content is in `lib/data.ts`.

```bash
pnpm install
pnpm dev      # local preview at http://localhost:3000
pnpm build    # optimises images, then writes the site to ./out
```

## Deploy

**Netlify:** import the repository. `netlify.toml` sets the build command and publish folder.

**Cloudflare (Workers):** import the repository with build command `pnpm build` and deploy command
`npx wrangler deploy`. Or run `pnpm run deploy` from your computer.

**Cloudflare Pages:** build command `pnpm build`, output directory `out`.

## Media

- Put new images in `public/Assets` and reference them as `/Assets/name.png` in `lib/data.ts`.
- `pnpm media` creates small WebP copies. It also runs before every build.
- Compress new videos before adding them:
  `ffmpeg -i in.mp4 -vf scale=720:-2 -c:v libx264 -crf 28 -movflags +faststart public/media/video/name.mp4`
