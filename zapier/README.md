# Flight Queue for Zapier

A Zapier integration built from the hosted Flight Queue MCP server
(`https://mcp.flightqueue.com/mcp`) with Zapier's `@zapier/mcp-integration` SDK.
Each MCP tool becomes one Zapier action. Read-only tools become searches.
Sign-in uses the MCP server's OAuth (Dynamic Client Registration).

Zapier app: developer.zapier.com/app/252882

## Update the actions after a tool change

```bash
npm install
npm run build
printf "CLIENT_ID='dynamic'\nCLIENT_SECRET='dynamic'\n" > .env   # first time only
npx zapier invoke auth start      # first time only: sign in to Flight Queue
npx mcp-integration generate      # rewrites src/actions.generated.ts and src/tools.json
npm run build
npx zapier validate
npx zapier push
```

`zapier-platform-core` is pinned to 17.x because `@zapier/mcp-integration` 3.0.0
needs `^17.7.0`. Zapier staff must turn on `z.cache` for the app.
