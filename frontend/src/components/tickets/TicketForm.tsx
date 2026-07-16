import { TextField, MenuItem, Stack, Button, Alert } from '@mui/material';
import { useState } from 'react';
import { PRIORITIES } from '../../constants/statuses';
import type { TicketPriority } from '../../constants/statuses';
import type { User } from '../../types/ticket';

interface TicketFormData {
  title: string;
  description: string;
  priority: TicketPriority;
  assignedTo: string;
}

interface TicketFormProps {
  initial?: Partial<TicketFormData>;
  users: User[];
  onSubmit: (data: TicketFormData) => Promise<void>;
  submitLabel?: string;
  disabled?: boolean;
}

const TicketForm = ({
  initial,
  users,
  onSubmit,
  submitLabel = 'Save',
  disabled = false,
}: TicketFormProps) => {
  const [form, setForm] = useState<TicketFormData>({
    title: initial?.title ?? '',
    description: initial?.description ?? '',
    priority: initial?.priority ?? 'Medium',
    assignedTo: initial?.assignedTo ?? '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Title"
          required
          fullWidth
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          disabled={disabled || loading}
        />
        <TextField
          label="Description"
          required
          fullWidth
          multiline
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          disabled={disabled || loading}
        />
        <TextField
          select
          label="Priority"
          required
          fullWidth
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value as TicketPriority })}
          disabled={disabled || loading}
        >
          {PRIORITIES.map((p) => (
            <MenuItem key={p} value={p}>
              {p}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Assign To"
          fullWidth
          value={form.assignedTo}
          onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
          disabled={disabled || loading}
        >
          <MenuItem value="">Unassigned</MenuItem>
          {users.map((u) => (
            <MenuItem key={u._id} value={u._id}>
              {u.name}
            </MenuItem>
          ))}
        </TextField>
        <Button type="submit" variant="contained" disabled={disabled || loading}>
          {loading ? 'Saving...' : submitLabel}
        </Button>
      </Stack>
    </form>
  );
};

export default TicketForm;
