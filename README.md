# ZionCity

Citt number 7 of Zion — interactive 3D web experience built with React 19,
TypeScript, Vite, Three.js, Tailwind CSS, GSAP, and Firebase.

## Requirements

- Node.js 20+ (or Bun, matching `bun.lock`)
- npm, pnpm, or bun

## Development

```sh
bun install        # or: npm install
bun run dev        # or: npm run dev
```

The dev server listens on `http://localhost:3000`.

## Scripts

| Script | Purpose |
|---|---|
| `dev` | Start Vite on port 3000 |
| `build` | Production build plus the SHIELD self-test on `dist` |
| `preview` | Preview the production build |
| `lint` | TypeScript check (`tsc --noEmit`) |
| `shield:test` | Run the SHIELD audit self-test |
| `shield:audit` | Audit the built `dist` output |

## Configuration

Copy `.env.example` to `.env` and fill only local values. Never commit keys,
tokens, or real credentials. If a credential was exposed in Git history,
revoke and rotate it immediately.

## Security

Report vulnerabilities privately through
[GitHub Security Advisories](https://github.com/belentani7/ZionCity/security/advisories/new).
See [SECURITY.md](SECURITY.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).