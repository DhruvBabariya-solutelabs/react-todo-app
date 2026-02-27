import { Router } from 'express';
import { getTodos, createTodo, updateTodo, toggleTodo, deleteTodo } from '../controllers/todoController.js';
import { authenticateToken } from '../middleware/auth.js';
import { validateTodo, handleValidationErrors } from '../middleware/validation.js';

const router = Router();

// All routes are protected with JWT authentication
router.use(authenticateToken);

router.get('/', getTodos);
router.post('/', validateTodo, handleValidationErrors, createTodo);
router.put('/:id', validateTodo, handleValidationErrors, updateTodo);
router.patch('/:id/toggle', toggleTodo);
router.delete('/:id', deleteTodo);

export default router;
