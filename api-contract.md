# API Contract

Base URL: `http://localhost:5000/api`

## Response Format

**Success:**
```json
{ "success": true, "data": { } }
```

**Error:**
```json
{ "success": false, "message": "Human-readable message", "errors": [{ "field": "title", "msg": "Title is required" }] }
```

---

## List Users

GET /api/users

Purpose: List seeded users for assignee picker.

Response: `200 OK`

```json
{ "success": true, "data": [{ "id": "...", "name": "...", "email": "...", "role": "..." }] }
```

---

## Create Ticket

POST /api/tickets

Request:
```json
{
  "title": "Login issue",
  "description": "Cannot log in",
  "priority": "High",
  "assignedTo": "userId",
  "createdBy": "userId"
}
```

Response: `201 Created`

---

## List Tickets

GET /api/tickets

Query params:
- `search` — keyword search (title, description)
- `status` — filter by status

Example: `GET /api/tickets?search=login&status=Open`

Response: `200 OK`

---

## Ticket Details

GET /api/tickets/:id

Response: `200 OK` (includes populated assignedTo, createdBy, comments)

Errors: `404` if not found, `400` if invalid ID

---

## Update Ticket

PUT /api/tickets/:id

Request:
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "priority": "Medium",
  "assignedTo": "userId",
  "changedBy": "userId"
}
```

Response: `200 OK`

Errors: `400` if closed ticket or validation fails, `404` if not found

---

## Update Status

PATCH /api/tickets/:id/status

Request:
```json
{
  "status": "In Progress",
  "changedBy": "userId"
}
```

Valid transitions:
- Open → In Progress, Cancelled
- In Progress → Resolved, Cancelled
- Resolved → Closed

Response: `200 OK`

Errors: `400` if invalid transition or closed ticket

---

## Add Comment

POST /api/tickets/:id/comments

Request:
```json
{
  "message": "Investigating the issue",
  "createdBy": "userId"
}
```

Response: `201 Created`

Errors: `404` if ticket not found

---

## Ticket History

GET /api/tickets/:id/history

Response: `200 OK`

```json
{ "success": true, "data": [{ "field": "status", "oldValue": "Open", "newValue": "In Progress", "changedBy": {}, "changedAt": "..." }] }
```
