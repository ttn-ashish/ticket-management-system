import { Chip } from '@mui/material';
import type { TicketStatus } from '../../constants/statuses';

const colorMap: Record<TicketStatus, 'default' | 'primary' | 'info' | 'success' | 'error' | 'warning'> = {
  Open: 'primary',
  'In Progress': 'info',
  Resolved: 'success',
  Closed: 'default',
  Cancelled: 'error',
};

const StatusBadge = ({ status }: { status: TicketStatus }) => (
  <Chip label={status} color={colorMap[status]} size="small" />
);

export default StatusBadge;
