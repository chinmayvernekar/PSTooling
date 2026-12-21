# PRO CADCAM Services — Sanity Studio CMS

This directory contains the Sanity Studio content management interface for the static GitHub Pages website.

## Setup & Deployment

1. **Install dependencies** (inside `studio/`):
   ```bash
   npm install
   ```
2. **Initialize / Link a Sanity Project**:
   ```bash
   npx sanity login
   npx sanity init --env
   ```
   Or copy `.env.example` to `.env` and fill in `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET=production`, and an Editor `SANITY_API_TOKEN` (from `sanity.io/manage` → API → Tokens).
3. **Update the static frontend config**:
   Set the same `projectId` in `../assets/js/sanity-config.js`.
4. **Configure CORS on Sanity** (so GitHub Pages can fetch content):
   In `sanity.io/manage` → API → CORS origins, add:
   - `https://<your-github-username>.github.io` (and your custom domain if any)
   - `http://localhost:*` / `http://127.0.0.1:*` for local testing
   *(Credentials are NOT needed — public read access is used for published content.)*
5. **Seed all existing content & images into Sanity**:
   ```bash
   npm run seed
   ```
6. **Deploy Sanity Studio for your client**:
   ```bash
   npx sanity deploy
   ```
   This publishes the visual editor at `https://<chosen-name>.sanity.studio`. Invite your client as an **Editor** in `sanity.io/manage` → Members (email/Google sign-in; **no GitHub account required**).

## Client Editing Workflow
- Open the `.sanity.studio` URL and sign in.
- Choose **Global Brand & Contact Settings**, **Pages** (*Home*, *Services & Carousels*, *About*, *Infrastructure*, *Materials*, *Portfolio*, *Contact*), or **Portfolio Projects & Photos**.
- Click any image → **Replace** / **Upload**, drag the focal-point circle if needed, update captions or text, and click **Publish**.
- Refresh the live GitHub Pages site to see updates immediately via Sanity's global CDN (`apicdn.sanity.io`).
