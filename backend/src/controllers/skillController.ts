import { Request, Response } from 'express';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from '../config/db';

export const getCategories = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM CATEGORIE ORDER BY nom ASC');
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

export const getSkills = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT c.id_competence, c.nom, c.niveau_maitrise, c.icone, c.id_categorie, cat.nom AS categorie_nom
      FROM COMPETENCE c
      JOIN CATEGORIE cat ON c.id_categorie = cat.id_categorie
      ORDER BY cat.nom ASC, c.niveau_maitrise DESC
    `);
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

export const createSkill = async (req: Request, res: Response): Promise<void> => {
  const { nom, niveau_maitrise, icone, id_categorie } = req.body;
  if (!nom || !id_categorie) {
    res.status(400).json({ message: 'Nom et catégorie requis.' });
    return;
  }
  try {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO COMPETENCE (nom, niveau_maitrise, icone, id_categorie) VALUES (?, ?, ?, ?)',
      [nom, niveau_maitrise || 50, icone || null, id_categorie]
    );
    res.status(201).json({ id_competence: result.insertId, message: 'Compétence ajoutée.' });
  } catch {
    res.status(500).json({ message: 'Erreur lors de l’ajout.' });
  }
};

export const updateSkill = async (req: Request, res: Response): Promise<void> => {
  const { nom, niveau_maitrise, icone, id_categorie } = req.body;
  try {
    await pool.query<ResultSetHeader>(
      'UPDATE COMPETENCE SET nom = ?, niveau_maitrise = ?, icone = ?, id_categorie = ? WHERE id_competence = ?',
      [nom, niveau_maitrise, icone || null, id_categorie, req.params.id]
    );
    res.json({ message: 'Compétence mise à jour.' });
  } catch {
    res.status(500).json({ message: 'Erreur lors de la modification.' });
  }
};

export const deleteSkill = async (req: Request, res: Response): Promise<void> => {
  try {
    await pool.query<ResultSetHeader>('DELETE FROM COMPETENCE WHERE id_competence = ?', [req.params.id]);
    res.json({ message: 'Compétence supprimée.' });
  } catch {
    res.status(500).json({ message: 'Erreur lors de la suppression.' });
  }
};