# BetterUptime

A website uptime monitoring app. Add a URL, and background workers check it every 3 minutes, record whether it is up or down, and track response time.

![BetterUptime architecture](docs/architecture.png)

## Features

- Sign up and sign in with JWT authentication (passwords hashed with bcrypt)
- Add websites and see their latest status and response time
- Per-website uptime history chart
- Checks run in separate processes, connected through Redis Streams

## How it works

1. The **web app** talks to the **API**, which stores users and websites in PostgreSQL.
2. Every 3 minutes the **publisher** reads all websites and adds them to a Redis stream.
3. A **worker** reads up to 5 jobs at a time through a consumer group.
4. It sends an HTTP GET to each site (5 second timeout) and saves `Up` or `Down` with the response time.
5. It acknowledges the jobs, and the dashboard shows the results through the API.

## Tech stack

| Layer    | Tools                                          |
| -------- | ---------------------------------------------- |
| Frontend | Next.js 16, React 19, Tailwind CSS 4, Recharts |
| Backend  | Express 5, Zod, JWT, bcrypt                    |
| Data     | PostgreSQL, Prisma 7, Redis Streams            |
| Tooling  | TypeScript, Bun, Turborepo                     |

## Project structure

```
apps/
  web/         Next.js frontend
  api/         Express REST API
  publisher/   Queues websites for checking
  worker/      Checks websites and saves results
  tests/       API tests
packages/
  db/          Prisma schema, migrations, client
  redis/       Redis Stream helpers
  ui/, eslint-config/, typescript-config/
```

## Getting started

You need [Bun](https://bun.sh) 1.2+, Node.js 20.19+, PostgreSQL and Redis.

```sh
bun install
```

### Environment variables

Create a `.env` file in each folder:

| Folder           | Variables                                                                       |
| ---------------- | ------------------------------------------------------------------------------- |
| `packages/db`    | `DATABASE_URL`                                                                  |
| `apps/api`       | `DATABASE_URL`, `JWT_SECRET`, `ACCESS_ORIGIN` (default `http://localhost:3000`) |
| `apps/publisher` | `DATABASE_URL`, `REDIS_URL`                                                     |
| `apps/worker`    | `DATABASE_URL`, `REDIS_URL`, `CONSUMER_GROUP`, `WORKER_ID`                      |
| `apps/web`       | `NEXT_PUBLIC_BACKEND_URL` (default `http://localhost:3001/api/v1`)              |

Example values:

```sh
DATABASE_URL="postgres://USER:PASSWORD@localhost:5432/betteruptime"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="use-a-long-random-string"
CONSUMER_GROUP="india"
WORKER_ID="india_1"
```

### Database and Redis setup

```sh
cd packages/db
bun run db:generate
bun run db:deploy
cd ../..

# Create the consumer group once, using the same name as CONSUMER_GROUP
redis-cli XGROUP CREATE betteruptime:website india $ MKSTREAM
```

### Run

Start each in its own terminal:

```sh
cd apps/api && bun run dev
cd apps/web && bun run dev
cd apps/worker && bun run start
cd apps/publisher && bun run start
```

Open http://localhost:3000.

## API

Base URL: `http://localhost:3001/api/v1`

| Method | Endpoint                              | Auth | Description                                |
| ------ | ------------------------------------- | ---- | ------------------------------------------ |
| POST   | `/users/signup`                       | No   | Create an account, returns a token         |
| POST   | `/users/signin`                       | No   | Sign in, returns a token                   |
| POST   | `/websites`                           | Yes  | Add a website                              |
| GET    | `/websites`                           | Yes  | List your websites with the last 5 checks  |
| GET    | `/websites/status/:websiteId?range=7` | Yes  | Daily uptime for 7 or 30 days (default 30) |

Send the token as `Authorization: Bearer <token>`.

## Tests

With the API running:

```sh
cd apps/tests && bun test
```

## Roadmap

- Delete website endpoint
- Multi-region checks
- Downtime alerts
