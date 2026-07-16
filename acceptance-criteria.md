# Acceptance Criteria

## Core Features

- [ ] User can create a ticket
- [ ] User can list all tickets
- [ ] User can view ticket details
- [ ] User can update ticket
- [ ] User can assign ticket
- [ ] User can add comments
- [ ] User can search tickets
- [ ] User can filter tickets by status

---

## Ticket Status Rules

- [ ] Open → In Progress
- [ ] In Progress → Resolved
- [ ] Resolved → Closed
- [ ] Open → Cancelled
- [ ] In Progress → Cancelled

Invalid transitions must return HTTP 400.

---

## Validation

- [ ] Title required
- [ ] Description required
- [ ] Priority required
- [ ] Status validated
- [ ] Invalid IDs handled

---

## Error Handling

- [ ] Proper HTTP status codes
- [ ] User-friendly error messages
- [ ] Backend validation errors returned

---

## Testing

- [ ] Integration tests pass
- [ ] State machine tests pass

---

## Documentation

- [ ] README completed
- [ ] API documented
- [ ] AI workflow documented