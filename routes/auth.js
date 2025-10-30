import express from 'express';
import { getLogin, getRegister, login, register, logout } from '../controllers/auth.js';

const router = express.Router();

// Auth routes
router.get('/login', getLogin);
router.post('/login', login);
router.get('/register', getRegister);
router.post('/register', register);
router.get('/logout', logout);

export default router;
