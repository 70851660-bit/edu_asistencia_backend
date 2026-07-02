import { Router } from 'express';
import { verifyToken, checkRole } from '../controllers/authController.js';
import { createCourse, getCourses, enrollStudent } from '../controllers/courseController.js';

const router = Router();

// Todos los roles pueden ver cursos
router.get('/', verifyToken, getCourses);
// Solo Admin y Gestor pueden crear cursos o matricular
router.post('/', verifyToken, checkRole('admin', 'gestor'), createCourse);
router.post('/enroll', verifyToken, checkRole('admin', 'gestor'), enrollStudent);

export default router;