import apiClient from './api';

export interface Todo {
  id: number;
  user_id: number;
  text: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export const todoService = {
  fetchTodos: async (): Promise<Todo[]> => {
    const { data } = await apiClient.get<{ todos: Todo[] }>('/todos');
    return data.todos;
  },

  createTodo: async (text: string): Promise<Todo> => {
    const { data } = await apiClient.post<{ todo: Todo }>('/todos', { text });
    return data.todo;
  },

  updateTodo: async (id: number, text: string): Promise<Todo> => {
    const { data } = await apiClient.put<{ todo: Todo }>(`/todos/${id}`, { text });
    return data.todo;
  },

  toggleTodo: async (id: number): Promise<Todo> => {
    const { data } = await apiClient.patch<{ todo: Todo }>(`/todos/${id}/toggle`);
    return data.todo;
  },

  deleteTodo: async (id: number): Promise<void> => {
    await apiClient.delete(`/todos/${id}`);
  }
};
