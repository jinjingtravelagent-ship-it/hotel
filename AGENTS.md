<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Startup: Read Full Context First

**Every agent MUST read the following files before doing any work in this repo:**

1. `/Users/derekmacmini/Desktop/hotel/CLAUDE.md` — project rules, API keys, dev server
2. `/Users/derekmacmini/Desktop/hotel/AGENTS.md` — this file (agent-specific rules)
3. `/Users/derekmacmini/Desktop/hotel/ENGINEERING_DESIGN.md` — architecture and design decisions
4. `/Users/derekmacmini/Desktop/hotel/package.json` — dependencies and scripts
5. `/Users/derekmacmini/Desktop/hotel/next.config.ts` — Next.js configuration

After reading these, run a quick `ls` of `app/`, `components/`, `hooks/`, `lib/`, and `types/` to orient yourself to the directory structure before writing or editing any code.
