import axios from 'axios';
import type { ApiResponse } from '../types/ticket';

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export const getData = <T>(response: { data: ApiResponse<T> }) => response.data.data;

export default client;
