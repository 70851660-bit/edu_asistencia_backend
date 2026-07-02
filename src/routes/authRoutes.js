import { Router } from 'express';
import { register, login, verifyToken, checkRole } from '../controllers/authController.js';

const router = Router();

router.post('/login', login);
// Solo un Admin puede registrar nuevos usuarios (gestores, reportes, otros admins)
router.post('/register', verifyToken, checkRole('admin'), register);

export default router;