# Database Setup

## Prerequisites

- MongoDB running locally (default port `27017`)

## Configuration

Copy `backend/.env.example` to `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ticket-management
NODE_ENV=development
```

## Seed Users

From the `backend` directory:

```bash
npm run seed
```

Seeds internal users for assignee selection and audit `changedBy` / `createdBy` fields.

## Test Database

Integration tests use `mongodb-memory-server` — no local MongoDB required for `npm test`.
