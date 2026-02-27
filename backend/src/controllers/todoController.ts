import { Request, Response } from 'express';
import { AuthRequest, AuthUser, CreateTodoBody, UpdateTodoBody } from '../types/index.js';
import { Todo } from '../models/index.js';

export const getTodos = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;

    const todos = await Todo.findAll({
      where: { user_id: userId },
      order: [['created_at', 'DESC']]
    });

    res.json({ todos });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({ error: 'Error fetching todos' });
  }
};

export const createTodo = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { text } = req.body;

    const todo = await Todo.create({
      user_id: userId,
      text,
      completed: false
    });

    res.status(201).json({ todo });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(500).json({ error: 'Error creating todo' });
  }
};

export const updateTodo = async (
  req: Request<{ id: string }, {}, UpdateTodoBody> & { user?: AuthUser },
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const todoId = parseInt(req.params.id);
    const { text } = req.body;

    const todo = await Todo.findOne({
      where: { id: todoId, user_id: userId }
    });

    if (!todo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    todo.text = text;
    todo.updated_at = new Date();
    await todo.save();

    res.json({ todo });
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({ error: 'Error updating todo' });
  }
};

export const toggleTodo = async (
  req: Request<{ id: string }> & { user?: AuthUser },
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const todoId = parseInt(req.params.id);

    const todo = await Todo.findOne({
      where: { id: todoId, user_id: userId }
    });

    if (!todo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    todo.completed = !todo.completed;
    todo.updated_at = new Date();
    await todo.save();

    res.json({ todo });
  } catch (error) {
    console.error('Toggle todo error:', error);
    res.status(500).json({ error: 'Error toggling todo' });
  }
};

export const deleteTodo = async (
  req: Request<{ id: string }> & { user?: AuthUser },
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const todoId = parseInt(req.params.id);

    const todo = await Todo.findOne({
      where: { id: todoId, user_id: userId }
    });

    if (!todo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    await todo.destroy();

    res.json({ message: 'Todo deleted' });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({ error: 'Error deleting todo' });
  }
};
