import client, { getData } from './client';
import type {
  CreateTicketPayload,
  Ticket,
  TicketHistory,
  UpdateTicketPayload,
} from '../types/ticket';
import type { TicketStatus } from '../constants/statuses';

export const fetchTickets = async (params?: {
  search?: string;
  status?: TicketStatus;
}) => {
  const res = await client.get('/tickets', { params });
  return getData<Ticket[]>(res);
};

export const fetchTicket = async (id: string) => {
  const res = await client.get(`/tickets/${id}`);
  return getData<Ticket>(res);
};

export const createTicket = async (payload: CreateTicketPayload) => {
  const res = await client.post('/tickets', payload);
  return getData<Ticket>(res);
};

export const updateTicket = async (id: string, payload: UpdateTicketPayload) => {
  const res = await client.put(`/tickets/${id}`, payload);
  return getData<Ticket>(res);
};

export const updateTicketStatus = async (
  id: string,
  status: TicketStatus,
  changedBy: string
) => {
  const res = await client.patch(`/tickets/${id}/status`, { status, changedBy });
  return getData<Ticket>(res);
};

export const fetchTicketHistory = async (id: string) => {
  const res = await client.get(`/tickets/${id}/history`);
  return getData<TicketHistory[]>(res);
};
