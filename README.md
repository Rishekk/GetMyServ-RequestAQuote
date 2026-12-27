# GetMyServ · Request a quote

A small service-request board for the UAE. Post a title, category, AED budget and city, then filter the board and see how many provider quotes each request has received.

## Run locally

Install Docker with Compose and start its engine. From the project directory run:

```sh
docker compose up --build
```

Open http://localhost:3000. On first startup the app applies the PostgreSQL migration and seeds three fictional service requests with zero, one and two quotes. A named volume preserves the board when you stop it with `docker compose down`. The seed skips a populated board.

## Development

With Node.js 22 and a running PostgreSQL database, set `DATABASE_URL` to your database connection string. Run:

```sh
npm install
npx prisma generate
npm run db:deploy
npm run db:seed
npm run dev
```

The Express server mounts the API before the Next.js handler, so the page and API share a single origin and port. For production, run `npm run build` and then `npm start` with the same database connection.

## API

| Method | Path | Result |
| --- | --- | --- |
| GET | /api/requests | All requests, newest first |
| GET | /api/requests?category=Cleaning | Requests in one category |
| POST | /api/requests | Create a request and return it with HTTP 201 |

```sh
curl -X POST http://localhost:3000/api/requests \
  -H 'Content-Type: application/json' \
  -d '{"title":"Clean a studio","category":"Cleaning","budget":"320.50","city":"Dubai"}'
```

Categories are Maintenance, Cleaning, Moving, Landscaping and Other. Each response row contains the request ID, title, category, city, decimal budget as a string, creation time and integer quoteCount. Prisma counts related quote records. PostgreSQL stores monetary values in NUMERIC(12,2) columns. Invalid fields return HTTP 422 with a message and per-field errors. An unsupported filter returns HTTP 400.

## Verification

Run `npm test` with Node.js 22 or later. The unit suite checks field normalization, invalid input, AED precision and quote counts. After starting the stack, run `node --test integration/http.js` against a disposable local board. It creates one sample request and checks creation, listing, filtering and validation over HTTP.

To check the mobile layout, open the board at a 390px viewport. The form moves above the cards. Submit a zero budget to see the field error, then use a positive amount to post the request.


## AI disclosure

I used OpenAI Codex to help build the Next.js interface, Express API, Prisma schema and migrations, Docker setup, automated tests, and README. I ran the app locally with Docker Desktop. I used ElevenLabs Studio for the walkthrough narration.
