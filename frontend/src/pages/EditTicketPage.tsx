import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Typography, Paper, Alert } from '@mui/material';
import TicketForm from '../components/tickets/TicketForm';
import { fetchTicket, updateTicket } from '../api/tickets';
import { useUserContext } from '../context/UserContext';
import type { Ticket } from '../types/ticket';

const EditTicketPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { users, currentUser } = useUserContext();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    fetchTicket(id)
      .then(setTicket)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'));
  }, [id]);

  if (!currentUser) return null;

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!ticket) return null;

  const isClosed = ticket.status === 'Closed';

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Edit Ticket
      </Typography>
      {isClosed && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          This ticket is closed and cannot be edited.
        </Alert>
      )}
      <Paper sx={{ p: 3 }}>
        <TicketForm
          users={users}
          disabled={isClosed}
          initial={{
            title: ticket.title,
            description: ticket.description,
            priority: ticket.priority,
            assignedTo: ticket.assignedTo?._id ?? '',
          }}
          onSubmit={async (data) => {
            if (!id) return;
            await updateTicket(id, {
              title: data.title,
              description: data.description,
              priority: data.priority,
              assignedTo: data.assignedTo || undefined,
              changedBy: currentUser._id,
            });
            navigate(`/tickets/${id}`);
          }}
        />
      </Paper>
    </>
  );
};

export default EditTicketPage;
