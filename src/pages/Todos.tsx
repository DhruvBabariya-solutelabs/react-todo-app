import { useState, useEffect } from 'react';
import type { FormEvent, JSX } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks.ts';
import { fetchTodos, createTodo, updateTodo, deleteTodo, toggleTodo, clearTodos } from '../store/todosSlice';
import { logout } from '../store/authSlice';
import type { Todo } from '../store/todosSlice';
import './Todos.css';

function Todos(): JSX.Element {
  const [todoText, setTodoText] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { todos, loading, error } = useAppSelector((state) => state.todos);
  const { user } = useAppSelector((state) => state.auth);

  // Fetch todos on component mount
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  // Handle adding a new todo or updating an existing one
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = todoText.trim();
    if (!trimmed) return;

    try {
      if (editingId) {
        await dispatch(updateTodo({ id: editingId, text: trimmed })).unwrap();
        setEditingId(null);
      } else {
        await dispatch(createTodo(trimmed)).unwrap();
      }
      setTodoText('');
    } catch (err) {
      console.error('Failed to save todo:', err);
    }
  };

  // Handle deleting a todo
  const handleDeleteTodo = async (id: number) => {
    try {
      await dispatch(deleteTodo(id)).unwrap();
    } catch (err) {
      console.error('Failed to delete todo:', err);
    }
  };

  // Handle toggling todo completion
  const handleToggleTodo = async (id: number) => {
    try {
      await dispatch(toggleTodo(id)).unwrap();
    } catch (err) {
      console.error('Failed to toggle todo:', err);
    }
  };

  // Start editing a todo
  const handleEditTodo = (todo: Todo) => {
    setEditingId(todo.id);
    setTodoText(todo.text);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setTodoText('');
  };

  // Handle logout
  const handleLogout = () => {
    dispatch(clearTodos());
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="todos-container">
      <div className="todos-header">
        <h1 className="todos-title">My Todos</h1>
        <div className="header-actions">
          <span className="username">Welcome, {user?.username || 'User'}!</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>

      <div className="todos-content">
        {error && <div className="error-banner">{error}</div>}
        
        <form onSubmit={handleSubmit} className="add-todo-form">
          <input
            type="text"
            value={todoText}
            onChange={(e) => setTodoText(e.target.value)}
            placeholder={editingId ? 'Update todo text...' : 'Add a new todo...'}
            className="todo-input"
          />
          <button type="submit" className="add-button">
            {editingId ? 'Update Todo' : 'Add Todo'}
          </button>
          {editingId && (
            <button
              type="button"
              className="cancel-edit-button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}
        </form>

        <div className="todos-list">
          {loading && todos.length === 0 ? (
            <div className="loading-state">
              <p>Loading todos...</p>
            </div>
          ) : todos.length === 0 ? (
            <div className="empty-state">
              <p>No todos yet. Add one above to get started!</p>
            </div>
          ) : (
            todos.map((todo: Todo) => (
              <div
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span className="todo-text">{todo.text}</span>
                <div className="todo-actions">
                  <button
                    type="button"
                    className="edit-button"
                    onClick={() => handleEditTodo(todo)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTodo(todo.id)}
                    className="delete-button"
                    aria-label="Delete todo"
                    disabled={!todo.completed}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Todos;
