import { useCallback, useEffect, useState } from 'react';
import { Typography, Stack, Alert, CircularProgress } from '@mui/material';
import { fetchTickets } from '../api/tickets';
import TicketCard from '../components/tickets/TicketCard';
import TicketFilters from '../components/tickets/TicketFilters';
import type { Ticket } from '../types/ticket';
import type { TicketStatus } from '../constants/statuses';

const TicketListPage = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTickets = useCallback(async (search = '', status: TicketStatus | '' = '') => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTickets({
        ...(search && { search }),
        ...(status && { status }),
      });
      setTickets(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tickets');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Tickets
      </Typography>
      <TicketFilters onFilter={loadTickets} />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading ? (
        <CircularProgress />
      ) : tickets.length === 0 ? (
        <Typography color="text.secondary">No tickets found.</Typography>
      ) : (
        <Stack spacing={2}>
          {tickets.map((t) => (
            <TicketCard key={t._id} ticket={t} />
          ))}
        </Stack>
      )}
    </>
  );
};

export default TicketListPage;
