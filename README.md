# og-image-api

> Dynamic Open Graph image generator — deploy to Vercel, get social preview images via URL.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Deploy with Vercel](https://img.shields.io/badge/Vercel-Deploy-black?logo=vercel)](https://vercel.com)

**[Live Demo](https://og-image-api.vercel.app)** (replace with your deployment URL)

---

## How it works

Hit the `/api/og` endpoint with query parameters and get a `1200x630` PNG image back — perfect for `og:image` meta tags.

```
GET /api/og?title=Hello%20World&description=My%20awesome%20project&theme=dark&accent=6366f1&icon=🚀
```

Returns a PNG image.

## Query parameters

| Parameter     | Type                         | Default           | Description                          |
| ------------- | ---------------------------- | ----------------- | ------------------------------------ |
| `title`       | string                       | `Open Graph Image`| Main heading text                    |
| `description` | string                       | (empty)           | Subtitle below the title             |
| `theme`       | `dark` \| `light` \| `gradient` | `dark`         | Color theme                          |
| `accent`      | hex color (no `#`)           | `6366f1`          | Accent color for the left bar        |
| `icon`        | emoji                        | (empty)           | Emoji in the top-right corner        |

## Examples

```
/api/og?title=My+Blog+Post&theme=dark&icon=📝
/api/og?title=Product+Launch&description=v2.0+is+here&theme=gradient&accent=ec4899&icon=🎉
/api/og?title=API+Docs&theme=light&accent=10b981&icon=📖
```

## Usage in HTML

```html
<meta property="og:image" content="https://your-domain.vercel.app/api/og?title=My+Page&theme=dark" />
```

## Deploy your own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FYOUR_USERNAME%2Fog-image-api)

Or manually:

```bash
git clone https://github.com/YOUR_USERNAME/og-image-api.git
cd og-image-api
npm install
npm run dev
```

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, Edge Runtime)
- [next/og](https://vercel.com/docs/functions/og-image-generation) (ImageResponse)
- [Tailwind CSS v4](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## License

MIT
