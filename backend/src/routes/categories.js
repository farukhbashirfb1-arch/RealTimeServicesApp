import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { listCategories, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController.js';
const r=Router();
r.get('/', auth, listCategories);
r.post('/', auth, requireRole('admin'), createCategory);
r.put('/:id', auth, requireRole('admin'), updateCategory);
r.delete('/:id', auth, requireRole('admin'), deleteCategory);
export default r;
