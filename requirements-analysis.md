# Requirement Analysis

## Selected Project Option

Support Ticket Management System (Backend-heavy)

## My Understanding

The objective is to build a full-stack Support Ticket Management System that allows internal users to create, manage, update, search, and track support tickets throughout their lifecycle.

The application should demonstrate AI-assisted software development across the entire lifecycle, including requirement analysis, planning, implementation, testing, debugging, code review, and documentation.

The application must persist data using a database, validate all inputs, and enforce ticket status transitions through a backend state machine.

---

## Functional Requirements

- Create a support ticket
- View all tickets
- View ticket details
- Update ticket information
- Assign tickets to users
- Change ticket status following valid transitions
- Add comments to tickets
- Search tickets by keyword
- Filter tickets by status
- Persist data in MongoDB
- Display meaningful validation and error messages

---

## Non-Functional Requirements

- Clean and maintainable code
- RESTful API design
- Proper input validation
- Consistent error handling
- Modular architecture
- Responsive frontend
- Database persistence
- Integration testing
- Easy local setup

---

## Assumptions

- Authentication is not required.
- Users are pre-seeded in the database.
- Only internal users access the system.
- Ticket IDs are generated automatically.
- MongoDB is available locally.

---

## Clarifications (Resolved)

- **Closed tickets:** Read-only. No field or status updates allowed.
- **Comment deletion:** Not supported. Comments are permanent.
- **Ticket history:** Yes. Field and status changes are recorded in a `TicketHistory` audit collection.

---

## Edge Cases

- Empty title
- Empty description
- Invalid status transition
- Invalid priority
- Invalid ticket ID
- Searching with no results
- Updating non-existing ticket
- Adding comments to deleted/non-existing ticket