# Ticket Management System

Full-stack Support Ticket Management System for internal users.

## Tech Stack

- **Frontend:** React (Vite), TypeScript, Material UI, React Router, Axios
- **Backend:** Express.js, Mongoose, express-validator
- **Database:** MongoDB
- **Testing:** Jest, Supertest, mongodb-memory-server

## Prerequisites

- Node.js 18+
- MongoDB (local, for development)

## Setup

### 1. Install dependencies

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
```

### 3. Seed users

```bash
npm run seed
```

### 4. Start development

```bash
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:5173 (proxies `/api` to backend)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start backend + frontend |
| `npm test` | Run backend integration tests |
| `npm run seed` | Seed users into MongoDB |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List seeded users |
| GET | `/api/tickets` | List tickets (`?search=&status=`) |
| POST | `/api/tickets` | Create ticket |
| GET | `/api/tickets/:id` | Ticket details + comments |
| PUT | `/api/tickets/:id` | Update ticket fields |
| PATCH | `/api/tickets/:id/status` | Change status (state machine) |
| POST | `/api/tickets/:id/comments` | Add comment |
| GET | `/api/tickets/:id/history` | Audit history |

See [api-contract.md](api-contract.md) for request/response shapes.

## Architecture

```
routes → controllers → services → models
```

- Status transitions enforced in `backend/src/constants/transitions.js`
- Closed tickets are read-only
- Field changes recorded in `TicketHistory` collection

## Project Structure

```
backend/src/
  config/       # DB + env
  constants/    # Statuses, priorities, transitions
  models/       # Mongoose schemas
  validators/   # express-validator rules
  services/     # Business logic
  controllers/  # HTTP handlers
  routes/       # Route definitions
  middleware/   # Error handling, validation
  seeds/        # User seed script

frontend/src/
  api/          # Axios API client
  components/   # Reusable UI
  pages/        # Route pages
  context/      # Current user selection
  types/        # TypeScript interfaces
```

## Testing

```bash
cd backend
npm test
```

Integration tests use in-memory MongoDB — no local MongoDB required for tests.

## Documentation

- [requirements-analysis.md](requirements-analysis.md)
- [data-model.md](data-model.md)
- [api-contract.md](api-contract.md)
- [acceptance-criteria.md](acceptance-criteria.md)
- [database/setup-notes.md](database/setup-notes.md)
