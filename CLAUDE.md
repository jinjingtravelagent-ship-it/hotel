@AGENTS.md

# Project Rules

## API Keys
The Google Maps Platform API key is already configured in `.env.local`. Do NOT ask the user for it again. Both `NEXT_PUBLIC_GOOGLE_MAPS_KEY` and `GOOGLE_PLACES_KEY` are set. Assume all keys in `.env.local` are current and valid — never prompt the user to provide them.

## Package Installation
Install all packages on behalf of the user without asking for confirmation. Use pnpm. Node is available via nvm — always source it first:
```bash
export NVM_DIR="$HOME/.nvm" && \. "$NVM_DIR/nvm.sh"
```

## Dev Server
Run with: `export NVM_DIR="$HOME/.nvm" && \. "$NVM_DIR/nvm.sh" && pnpm dev`
App runs at http://localhost:3000.
