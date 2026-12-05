# Logo Master

A responsive React logo-guessing game powered by Logo.dev's image CDN.
Each logo has a 20-second timer; it becomes clearer as time runs out, and timeout reveals the answer.
Players can reveal one first-letter and letter-count clue per logo.
Before each game, players enter a nickname and choose Easy, Medium, or Hard; Hard uses less-familiar brands.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_LOGO_DEV_TOKEN` to your Logo.dev **publishable** key.
3. Install dependencies and start the dev server:

   ```sh
   npm install
   npm run dev
   ```

The browser uses the publishable key to request logo images from `img.logo.dev`. Never put a Logo.dev API secret in a `VITE_` variable or browser code. If an API secret has been exposed, revoke it and create a replacement.

## Deploy to GitHub Pages

1. In the repository, open **Settings → Secrets and variables → Actions → Repository secrets** and add `VITE_LOGO_DEV_TOKEN` with your Logo.dev publishable key. Use a repository secret (not an environment secret), and never use the API secret.
2. Open **Settings → Pages** and set the source to **GitHub Actions** (not **Deploy from a branch**).
3. Push to `main` to deploy automatically, or run the **Deploy to GitHub Pages** workflow manually.

The site will be available at `https://polszstack.github.io/Logo-Master/` after the workflow succeeds.