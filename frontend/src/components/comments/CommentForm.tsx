import { Stack, TextField, Button } from '@mui/material';
import { useState } from 'react';

interface CommentFormProps {
  onSubmit: (message: string) => Promise<void>;
}

const CommentForm = ({ onSubmit }: CommentFormProps) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setError('');
    setLoading(true);
    try {
      await onSubmit(message);
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={1}>
        <TextField
          label="Add a comment"
          multiline
          rows={2}
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={loading}
          error={!!error}
          helperText={error}
        />
        <Button type="submit" variant="contained" disabled={loading || !message.trim()}>
          {loading ? 'Posting...' : 'Post Comment'}
        </Button>
      </Stack>
    </form>
  );
};

export default CommentForm;
