import { Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import TicketForm from '../components/tickets/TicketForm';
import { createTicket } from '../api/tickets';
import { useUserContext } from '../context/UserContext';

const CreateTicketPage = () => {
  const navigate = useNavigate();
  const { users, currentUser } = useUserContext();

  if (!currentUser) return null;

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Create Ticket
      </Typography>
      <Paper sx={{ p: 3 }}>
        <TicketForm
          users={users}
          submitLabel="Create Ticket"
          onSubmit={async (data) => {
            const ticket = await createTicket({
              title: data.title,
              description: data.description,
              priority: data.priority,
              createdBy: currentUser._id,
              ...(data.assignedTo && { assignedTo: data.assignedTo }),
            });
            navigate(`/tickets/${ticket._id}`);
          }}
        />
      </Paper>
    </>
  );
};

export default CreateTicketPage;
