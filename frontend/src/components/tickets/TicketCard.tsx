import { Card, CardContent, Typography, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import type { Ticket } from '../../types/ticket';
import StatusBadge from './StatusBadge';

const TicketCard = ({ ticket }: { ticket: Ticket }) => (
  <Card
    component={RouterLink}
    to={`/tickets/${ticket._id}`}
    sx={{ textDecoration: 'none', display: 'block', '&:hover': { boxShadow: 4 } }}
  >
    <CardContent>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="h6" color="text.primary">
          {ticket.title}
        </Typography>
        <StatusBadge status={ticket.status} />
      </Stack>
      <Typography variant="body2" color="text.secondary" noWrap>
        {ticket.description}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
        Priority: {ticket.priority}
        {ticket.assignedTo && ` · Assigned: ${ticket.assignedTo.name}`}
      </Typography>
    </CardContent>
  </Card>
);

export default TicketCard;
