import { Router } from 'express';
import {
  getProjects,
  createProject,
  updateProject,
  toggleFeatured,
  deleteProject,
} from '../controllers/projectController';
import { verifyToken } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', getProjects);
router.post('/', verifyToken, createProject);
router.put('/:id', verifyToken, updateProject);
router.patch('/:id/featured', verifyToken, toggleFeatured);
router.delete('/:id', verifyToken, deleteProject);

export default router;