import { Request, Response } from 'express';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from '../config/db';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getProfile = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id_admin, nom, email, avatar_url, bio, url_cv FROM ADMINISTRATEUR LIMIT 1'
    );
    if (rows.length === 0) {
      res.status(404).json({ message: 'Profil administrateur non configuré.' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('Erreur getProfile:', error);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  const { nom, avatar_url, bio, url_cv } = req.body;
  try {
    await pool.query<ResultSetHeader>(
      'UPDATE ADMINISTRATEUR SET nom = ?, avatar_url = ?, bio = ?, url_cv = ? WHERE id_admin = ?',
      [nom, avatar_url || null, bio || null, url_cv || null, req.admin?.id]
    );
    res.json({ message: 'Profil mis à jour avec succès.' });
  } catch (error) {
    console.error('Erreur updateProfile:', error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du profil.' });
  }
};