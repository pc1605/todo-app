import api from './api';
import { ENDPOINTS } from './endpoints';
import Todo from '../models/Todo';

export const todoService = {
  fetchAll: async () => {
    const response = await api.get<any[]>(ENDPOINTS.TODOS);
    return response.data;
  },

  sync: async (todos: Todo[]) => {
    const response = await api.post(ENDPOINTS.SYNC, todos);
    console.log('Sync response:', response.data);
    return response.data;
  },
};
