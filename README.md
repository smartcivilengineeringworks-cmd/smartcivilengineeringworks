# Smart Civil Engineering Works

## CI/CD

GitHub Actions runs lint and production build checks for pull requests and pushes to `main` or `master`. Pushes to the repository's default branch deploy to Vercel when the repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` are configured. Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to the Vercel project environment for shared Redis caching.

## Redis project cache

The public projects API caches database results in Upstash Redis for five minutes. Project create, update, and delete operations clear the cache. If Redis credentials are absent or Redis is unavailable, the API continues to query Neon directly. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in `.env` for the standalone backend and in the Vercel project environment for serverless deployments.

## Standalone API load balancing

Docker Compose runs the Express API behind Nginx. Start multiple API instances and the load balancer with:

```sh
docker compose up --build --scale api=3
```

Set the backend variables from `.env.example` in `.env` before starting. The Nginx service listens on port 80 and balances requests across the API instances. Vercel already distributes traffic for its serverless API deployments.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
