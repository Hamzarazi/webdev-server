# webdev-server

Express HTTP server for the Kambaz application (CS 5610, Chapter 5).

```bash
npm install
cp .env.example .env
npm run dev      # nodemon + tsx on http://localhost:4000
npm start        # tsx index.ts (Render start command)
```

Data lives in memory, seeded from `Kambaz/Database/*.json`; a restart resets it.
