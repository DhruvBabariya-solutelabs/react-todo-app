import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { todoService, type Todo as TodoType } from '../services/todoService';

// Export Todo interface from service
export type Todo = TodoType;

// Todos state interface
interface TodosState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: TodosState = {
  todos: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchTodos = createAsyncThunk(
  'todos/fetch',
  async (_, { rejectWithValue }) => {
    try {
      return await todoService.fetchTodos();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to fetch todos');
    }
  }
);

export const createTodo = createAsyncThunk(
  'todos/create',
  async (text: string, { rejectWithValue }) => {
    try {
      return await todoService.createTodo(text);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to create todo');
    }
  }
);

export const updateTodo = createAsyncThunk(
  'todos/update',
  async ({ id, text }: { id: number; text: string }, { rejectWithValue }) => {
    try {
      return await todoService.updateTodo(id, text);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to update todo');
    }
  }
);

export const toggleTodo = createAsyncThunk(
  'todos/toggle',
  async (id: number, { rejectWithValue }) => {
    try {
      return await todoService.toggleTodo(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to toggle todo');
    }
  }
);

export const deleteTodo = createAsyncThunk(
  'todos/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await todoService.deleteTodo(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error || 'Failed to delete todo');
    }
  }
);

// Todos slice
const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    clearTodos: (state) => {
      state.todos = [];
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    // Fetch todos
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // Create todo
    builder
      .addCase(createTodo.pending, (state) => {
        state.error = null;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.todos.unshift(action.payload);
      })
      .addCase(createTodo.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    // Update todo
    builder
      .addCase(updateTodo.fulfilled, (state, action) => {
        const index = state.todos.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    // Toggle todo
    builder
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const index = state.todos.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
      })
      .addCase(toggleTodo.rejected, (state, action) => {
        state.error = action.payload as string;
      });

    // Delete todo
    builder
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { clearTodos, clearError } = todosSlice.actions;
export default todosSlice.reducer;
