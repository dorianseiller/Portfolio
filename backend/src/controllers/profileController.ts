import { Request, Response } from 'express';
import { pool as db } from '../config/db';
export const getProfile = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [rows]: any = await db.query('SELECT * FROM PROFIL WHERE id_profil = 1');
    res.json(rows[0] || null);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la récupération du profil' });
  }
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nom, bio, avatar_url, url_cv } = req.body;
    await db.query(
      'UPDATE PROFIL SET nom = ?, bio = ?, avatar_url = ?, url_cv = ? WHERE id_profil = 1',
      [nom, bio, avatar_url || null, url_cv || null]
    );
    res.json({ message: 'Profil mis à jour avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du profil' });
  }
};