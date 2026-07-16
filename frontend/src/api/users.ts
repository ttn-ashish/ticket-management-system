import client, { getData } from './client';
import type { User } from '../types/ticket';

export const fetchUsers = async () => {
  const res = await client.get('/users');
  return getData<User[]>(res);
};
