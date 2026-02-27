import { Router } from 'express';
import { signup, login, refreshAccessToken, logout } from '../controllers/authController.js';
import { validateSignup, validateLogin, handleValidationErrors } from '../middleware/validation.js';

const router = Router();

router.post('/signup', validateSignup, handleValidationErrors, signup);
router.post('/login', validateLogin, handleValidationErrors, login);
router.post('/refresh', refreshAccessToken);
router.post('/logout', logout);

export default router;
