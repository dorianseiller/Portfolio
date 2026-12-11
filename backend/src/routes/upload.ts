import { Router, Response } from 'express';
import { AuthRequest, verifyToken } from '../middlewares/authMiddleware';
import { upload } from '../middlewares/upload';

const router = Router();

router.post('/', verifyToken, upload.single('image'), (req: AuthRequest, res: Response): void => {
  if (!req.file) {
    res.status(400).json({ message: 'Aucun fichier image reçu' });
    return;
  }
  const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url: imageUrl });
});

export default router;