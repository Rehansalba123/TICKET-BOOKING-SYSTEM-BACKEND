# Ticket Booking System (Node.js + Express + Postgres)

This repository contains a simple Ticket Booking System backend that demonstrates safe handling of concurrent bookings using Postgres transactions and row-level locking.

## Features
- Create shows/trips (admin)
- List shows
- Book seats with concurrency-safety (`SELECT ... FOR UPDATE` transactions)
- Booking statuses: `PENDING`, `CONFIRMED`, `FAILED`
- Simple expiry worker that marks `PENDING` bookings older than 2 minutes as `FAILED`

## Tech Stack
- Node.js
- Express
- Postgres (pg)
- dotenv

## Quick setup (local)

1. Clone or extract this project.
2. Install dependencies:
```bash
npm install
```
3. Create a Postgres database (example):
```bash
createdb ticketdb
```
4. Run the SQL migration to create tables:
```bash
psql "$DATABASE_URL" -f migrations/1_create_tables.sql
```
5. Create `.env` based on `.env.example`:
```
cp .env.example .env
# edit .env to set DATABASE_URL and PORT
```
6. Start the server:
```bash
npm start
```

## API Endpoints

- `POST /admin/shows` - create a show  
- `GET /api/shows` - list shows  
- `POST /api/book` - attempt to book seats  
- `GET /api/booking/:id` - get booking details

See examples in the repo.

## Notes
- This is a demo backend. For production you'll want to add authentication, validation, tests, Docker, CI, and better job scheduling for expiry.
