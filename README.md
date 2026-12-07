# webdev-server

Express HTTP server for the Kambaz application (CS 5610, Chapter 6).

```bash
npm install
cp .env.example .env
npm run dev      # nodemon + tsx on http://localhost:4000
npm start        # tsx index.ts (Render start command)
```

Data lives in MongoDB (`DATABASE_CONNECTION_STRING`). Seed a new database by importing
`Kambaz/Database/*.json` into the collections of the same names.
