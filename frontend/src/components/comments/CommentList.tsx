import { List, ListItem, ListItemText, Typography } from '@mui/material';
import type { Comment } from '../../types/ticket';

const CommentList = ({ comments }: { comments: Comment[] }) => {
  if (!comments.length) {
    return <Typography color="text.secondary">No comments yet.</Typography>;
  }

  return (
    <List>
      {comments.map((c) => (
        <ListItem key={c._id} alignItems="flex-start" sx={{ px: 0 }}>
          <ListItemText
            primary={c.message}
            secondary={`${c.createdBy.name} · ${new Date(c.createdAt).toLocaleString()}`}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default CommentList;
