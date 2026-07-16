Entities
User        (seeded only — no user-management UI required)
- id, name, email, role
 
Ticket
- id, title, description, priority, status,
  assignedTo, createdBy, createdAt, updatedAt
 
Comment
- id, ticketId, message, createdBy, createdAt
Features
Create a ticket.
List tickets.
View ticket details.
Update ticket fields (title, description, priority, assignee).
Change ticket status through the enforced state machine.
Add comments to a ticket.
Keyword search and filter by status.
Persist all data; data survives restart.
Validate required fields; reject invalid input at the backend.
Show meaningful error states in the UI.

Status state machine (the signature judgment piece — kept in Core)
Open         -> In Progress
In Progress  -> Resolved
Resolved     -> Closed
Open         -> Cancelled
In Progress  -> Cancelled
