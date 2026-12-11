import { Request, Response } from 'express';
import { pool as db } from '../config/db';

export const getProjects = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [rows] = await db.query('SELECT * FROM PROJET ORDER BY id_projet DESC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la récupération des projets' });
  }
};

export const createProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { titre, description, technologies, lien_github, lien_demo, image_url, est_vedette } = req.body;
    const [result]: any = await db.query(
      `INSERT INTO PROJET (titre, description, technologies, lien_github, lien_demo, image_url, est_vedette)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        titre,
        description,
        technologies || null,
        lien_github || null,
        lien_demo || null,
        image_url || null,
        est_vedette ? 1 : 0,
      ]
    );
    res.status(201).json({ id_projet: result.insertId, message: 'Projet créé' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la création du projet' });
  }
};

export const updateProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { titre, description, technologies, lien_github, lien_demo, image_url, est_vedette } = req.body;
    await db.query(
      `UPDATE PROJET
       SET titre = ?, description = ?, technologies = ?, lien_github = ?, lien_demo = ?, image_url = ?, est_vedette = ?
       WHERE id_projet = ?`,
      [
        titre,
        description,
        technologies || null,
        lien_github || null,
        lien_demo || null,
        image_url || null,
        est_vedette ? 1 : 0,
        req.params.id,
      ]
    );
    res.json({ message: 'Projet mis à jour' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du projet' });
  }
};

export const toggleFeatured = async (req: Request, res: Response): Promise<void> => {
  try {
    const { est_vedette } = req.body;
    await db.query('UPDATE PROJET SET est_vedette = ? WHERE id_projet = ?', [
      est_vedette ? 1 : 0,
      req.params.id,
    ]);
    res.json({ message: 'Affichage accueil mis à jour' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du statut accueil' });
  }
};

export const deleteProject = async (req: Request, res: Response): Promise<void> => {
  try {
    await db.query('DELETE FROM PROJET WHERE id_projet = ?', [req.params.id]);
    res.json({ message: 'Projet supprimé' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur lors de la suppression du projet' });
  }
};