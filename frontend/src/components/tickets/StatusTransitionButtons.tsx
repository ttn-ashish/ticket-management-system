import { Stack, Button } from '@mui/material';
import { STATUS_TRANSITIONS } from '../../constants/statuses';
import type { TicketStatus } from '../../constants/statuses';

interface StatusTransitionButtonsProps {
  currentStatus: TicketStatus;
  onTransition: (status: TicketStatus) => Promise<void>;
  disabled?: boolean;
}

const StatusTransitionButtons = ({
  currentStatus,
  onTransition,
  disabled = false,
}: StatusTransitionButtonsProps) => {
  const transitions = STATUS_TRANSITIONS[currentStatus];

  if (!transitions.length) return null;

  return (
    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
      {transitions.map((status) => (
        <Button
          key={status}
          variant="outlined"
          size="small"
          disabled={disabled}
          onClick={() => onTransition(status)}
        >
          Move to {status}
        </Button>
      ))}
    </Stack>
  );
};

export default StatusTransitionButtons;
