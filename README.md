# RiderLabs Marketing Site

A clean, professional marketing site for RiderLabs LLC built with Astro.

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Cloudflare Pages

### Option 1: Git Integration (Recommended)

1. Push this repo to GitHub/GitLab
2. Go to [Cloudflare Pages](https://dash.cloudflare.com/?to=/:account/pages)
3. Click "Create a project" → "Connect to Git"
4. Select your repository
5. Configure build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Deploy!

### Option 2: Direct Upload

```bash
# Build the site
npm run build

# Install Wrangler CLI (if not already installed)
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
wrangler pages deploy dist --project-name=riderlabs
```

## Customization

- **Contact email**: Update in `src/pages/index.astro` 
- **Site URL**: Update in `astro.config.mjs`
- **Colors**: Edit CSS variables in `src/layouts/Layout.astro`

## Structure

```
riderlabs-site/
├── src/
│   ├── layouts/
│   │   └── Layout.astro      # Base HTML layout
│   └── pages/
│       └── index.astro       # Homepage
├── public/
│   └── favicon.svg           # Site favicon
├── astro.config.mjs          # Astro configuration
├── package.json
└── tsconfig.json
```
