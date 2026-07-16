import { useCallback, useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import {
  Typography,
  Paper,
  Stack,
  Button,
  Alert,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  fetchTicket,
  updateTicketStatus,
  fetchTicketHistory,
} from '../api/tickets';
import { addComment } from '../api/comments';
import StatusBadge from '../components/tickets/StatusBadge';
import StatusTransitionButtons from '../components/tickets/StatusTransitionButtons';
import CommentList from '../components/comments/CommentList';
import CommentForm from '../components/comments/CommentForm';
import { useUserContext } from '../context/UserContext';
import type { Ticket, TicketHistory } from '../types/ticket';
import type { TicketStatus } from '../constants/statuses';

const TicketDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { currentUser } = useUserContext();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [history, setHistory] = useState<TicketHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const [ticketData, historyData] = await Promise.all([
        fetchTicket(id),
        fetchTicketHistory(id),
      ]);
      setTicket(ticketData);
      setHistory(historyData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load ticket');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const handleStatusChange = async (status: TicketStatus) => {
    if (!id || !currentUser) return;
    await updateTicketStatus(id, status, currentUser._id);
    await load();
  };

  const handleComment = async (message: string) => {
    if (!id || !currentUser) return;
    await addComment(id, message, currentUser._id);
    await load();
  };

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!ticket) return null;

  const isClosed = ticket.status === 'Closed';

  return (
    <>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">{ticket.title}</Typography>
        <StatusBadge status={ticket.status} />
      </Stack>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="body1" sx={{ mb: 2 }}>
          {ticket.description}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Priority: {ticket.priority}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Created by: {ticket.createdBy.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Assigned to: {ticket.assignedTo?.name ?? 'Unassigned'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Updated: {new Date(ticket.updatedAt).toLocaleString()}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          {!isClosed && (
            <Button variant="outlined" component={RouterLink} to={`/tickets/${id}/edit`}>
              Edit
            </Button>
          )}
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" gutterBottom>
          Status Actions
        </Typography>
        <StatusTransitionButtons
          currentStatus={ticket.status}
          onTransition={handleStatusChange}
          disabled={isClosed}
        />
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Comments
        </Typography>
        <CommentList comments={ticket.comments ?? []} />
        <Divider sx={{ my: 2 }} />
        <CommentForm onSubmit={handleComment} />
      </Paper>

      {history.length > 0 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            History
          </Typography>
          <List>
            {history.map((h) => (
              <ListItem key={h._id} sx={{ px: 0 }}>
                <ListItemText
                  primary={`${h.field}: ${String(h.oldValue ?? '—')} → ${String(h.newValue)}`}
                  secondary={`${h.changedBy.name} · ${new Date(h.changedAt).toLocaleString()}`}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </>
  );
};

export default TicketDetailPage;
