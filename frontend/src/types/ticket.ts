import type { TicketPriority, TicketStatus } from '../constants/statuses';

export type { TicketPriority, TicketStatus };

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface Comment {
  _id: string;
  ticketId: string;
  message: string;
  createdBy: User;
  createdAt: string;
}

export interface Ticket {
  _id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo?: User | null;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
  comments?: Comment[];
}

export interface TicketHistory {
  _id: string;
  ticketId: string;
  field: string;
  oldValue: unknown;
  newValue: unknown;
  changedBy: User;
  changedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: { field: string; msg: string }[];
}

export interface CreateTicketPayload {
  title: string;
  description: string;
  priority: TicketPriority;
  assignedTo?: string;
  createdBy: string;
}

export interface UpdateTicketPayload {
  title?: string;
  description?: string;
  priority?: TicketPriority;
  assignedTo?: string;
  changedBy: string;
}
