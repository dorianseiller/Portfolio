import { Request, Response } from 'express';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from '../config/db';

export const getAllProjects = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [projects] = await pool.query<RowDataPacket[]>(`
      SELECT p.*, GROUP_CONCAT(c.nom SEPARATOR ', ') AS technologies
      FROM PROJET p
      LEFT JOIN PROJET_COMPETENCE pc ON p.id_projet = pc.id_projet
      LEFT JOIN COMPETENCE c ON pc.id_competence = c.id_competence
      GROUP BY p.id_projet
      ORDER BY p.est_en_avant DESC, p.date_realisation DESC
    `);
    res.json(projects);
  } catch {
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

export const getProjectById = async (req: Request, res: Response): Promise<void> => {
  try {
    const [projects] = await pool.query<RowDataPacket[]>('SELECT * FROM PROJET WHERE id_projet = ?', [req.params.id]);
    if (projects.length === 0) {
      res.status(404).json({ message: 'Projet introuvable.' });
      return;
    }
    const [skills] = await pool.query<RowDataPacket[]>(
      'SELECT c.id_competence, c.nom, c.icone FROM COMPETENCE c JOIN PROJET_COMPETENCE pc ON c.id_competence = pc.id_competence WHERE pc.id_projet = ?',
      [req.params.id]
    );
    res.json({ ...projects[0], competences: skills });
  } catch {
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

export const createProject = async (req: Request, res: Response): Promise<void> => {
  const { titre, description, date_realisation, image_url, lien_github, lien_demo, est_en_avant, competences } = req.body;
  if (!titre || !description) {
    res.status(400).json({ message: 'Titre et description requis.' });
    return;
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [result] = await conn.query<ResultSetHeader>(
      'INSERT INTO PROJET (titre, description, date_realisation, image_url, lien_github, lien_demo, est_en_avant) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [titre, description, date_realisation || null, image_url || null, lien_github || null, lien_demo || null, est_en_avant ? 1 : 0]
    );
    const projectId = result.insertId;

    if (Array.isArray(competences) && competences.length > 0) {
      const values = competences.map((idComp: number) => [projectId, idComp]);
      await conn.query('INSERT INTO PROJET_COMPETENCE (id_projet, id_competence) VALUES ?', [values]);
    }

    await conn.commit();
    res.status(201).json({ id_projet: projectId, message: 'Projet créé avec succès.' });
  } catch {
    await conn.rollback();
    res.status(500).json({ message: 'Erreur lors de la création du projet.' });
  } finally {
    conn.release();
  }
};

export const updateProject = async (req: Request, res: Response): Promise<void> => {
  const { titre, description, date_realisation, image_url, lien_github, lien_demo, est_en_avant, competences } = req.body;
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query<ResultSetHeader>(
      'UPDATE PROJET SET titre = ?, description = ?, date_realisation = ?, image_url = ?, lien_github = ?, lien_demo = ?, est_en_avant = ? WHERE id_projet = ?',
      [titre, description, date_realisation || null, image_url || null, lien_github || null, lien_demo || null, est_en_avant ? 1 : 0, req.params.id]
    );

    if (Array.isArray(competences)) {
      await conn.query('DELETE FROM PROJET_COMPETENCE WHERE id_projet = ?', [req.params.id]);
      if (competences.length > 0) {
        const values = competences.map((idComp: number) => [req.params.id, idComp]);
        await conn.query('INSERT INTO PROJET_COMPETENCE (id_projet, id_competence) VALUES ?', [values]);
      }
    }

    await conn.commit();
    res.json({ message: 'Projet mis à jour.' });
  } catch {
    await conn.rollback();
    res.status(500).json({ message: 'Erreur lors de la modification.' });
  } finally {
    conn.release();
  }
};

export const deleteProject = async (req: Request, res: Response): Promise<void> => {
  try {
    await pool.query<ResultSetHeader>('DELETE FROM PROJET WHERE id_projet = ?', [req.params.id]);
    res.json({ message: 'Projet supprimé.' });
  } catch {
    res.status(500).json({ message: 'Erreur lors de la suppression.' });
  }
};