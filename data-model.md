# Data Model

## Enums

**Priority:** `Low` | `Medium` | `High`

**Status:** `Open` | `In Progress` | `Resolved` | `Closed` | `Cancelled`

---

## User

| Field | Type | Notes |
|--------|------|-------|
| id | ObjectId | Auto-generated |
| name | String | Required |
| email | String | Required, unique |
| role | String | e.g. `Agent`, `Admin` |

---

## Ticket

| Field | Type | Notes |
|--------|------|-------|
| id | ObjectId | Auto-generated |
| title | String | Required |
| description | String | Required |
| priority | String | Enum: Low, Medium, High |
| status | String | Enum: Open, In Progress, Resolved, Closed, Cancelled. Default: Open |
| assignedTo | ObjectId | Ref: User |
| createdBy | ObjectId | Ref: User |
| createdAt | Date | Auto |
| updatedAt | Date | Auto |

**Indexes:**
- `{ status: 1 }` — filter by status
- `{ title: "text", description: "text" }` — keyword search

**Business rules:**
- Closed tickets are read-only (no field or status updates).

---

## Comment

| Field | Type | Notes |
|--------|------|-------|
| id | ObjectId | Auto-generated |
| ticketId | ObjectId | Ref: Ticket, required |
| message | String | Required |
| createdBy | ObjectId | Ref: User |
| createdAt | Date | Auto |

**Business rules:**
- Comments are permanent (no delete).

---

## TicketHistory

Audit log for field and status changes.

| Field | Type | Notes |
|--------|------|-------|
| id | ObjectId | Auto-generated |
| ticketId | ObjectId | Ref: Ticket, required |
| field | String | e.g. `status`, `title`, `priority`, `assignedTo`, `description` |
| oldValue | Mixed | Previous value |
| newValue | Mixed | New value |
| changedBy | ObjectId | Ref: User |
| changedAt | Date | Auto |

**Indexes:**
- `{ ticketId: 1, changedAt: -1 }` — history timeline per ticket
