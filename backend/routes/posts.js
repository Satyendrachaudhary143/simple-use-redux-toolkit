import express from 'express';
import { createPost, deletePost, getPost, listPosts, updatePost } from '../controllers/postController.js';
import authMiddleware from '../middleware/auth.js';
import allowedRoles from '../middleware/role.js';



const router = express.Router();


// Public: list published posts
router.get('/', listPosts);
router.get('/:id', authMiddleware, getPost); // get single post; auth required to see unpublished


// Create post: writer or admin
router.post('/', authMiddleware, allowedRoles(['writer', 'admin']), createPost);


// Update & delete: owner or admin (handled in controller)
router.put('/:id', authMiddleware, updatePost);
router.delete('/:id', authMiddleware, deletePost);


export default router;