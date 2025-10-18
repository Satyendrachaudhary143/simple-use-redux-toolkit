import express from 'express';
import authMiddleware from '../middleware/auth.js';
import { changeRole, listUsers } from '../controllers/userController.js';
import allowedRoles from '../middleware/role.js';



const router = express.Router();


// Admin-only: list users, change role
router.get('/', authMiddleware, allowedRoles(['admin']), listUsers);
router.put('/:id/role', authMiddleware, allowedRoles(['admin']), changeRole);


export default router;