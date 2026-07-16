import client, { getData } from './client';
import type { Comment } from '../types/ticket';

export const addComment = async (
  ticketId: string,
  message: string,
  createdBy: string
) => {
  const res = await client.post(`/tickets/${ticketId}/comments`, {
    message,
    createdBy,
  });
  return getData<Comment>(res);
};
