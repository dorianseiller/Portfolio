import { Request, Response } from 'express';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from '../config/db';

export const sendMessage = async (req: Request, res: Response): Promise<void> => {
  const { nom_expediteur, email_expediteur, sujet, contenu } = req.body;
  if (!nom_expediteur || !email_expediteur || !contenu) {
    res.status(400).json({ message: 'Nom, email et message obligatoires.' });
    return;
  }

  try {
    await pool.query<ResultSetHeader>(
      'INSERT INTO MESSAGE (nom_expediteur, email_expediteur, sujet, contenu) VALUES (?, ?, ?, ?)',
      [nom_expediteur, email_expediteur, sujet || 'Sans objet', contenu]
    );
    res.status(201).json({ message: 'Message envoyé avec succès.' });
  } catch {
    res.status(500).json({ message: 'Erreur lors de l’envoi du message.' });
  }
};

export const getMessages = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM MESSAGE ORDER BY date_envoi DESC');
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

export const toggleMessageRead = async (req: Request, res: Response): Promise<void> => {
  try {
    await pool.query<ResultSetHeader>('UPDATE MESSAGE SET est_lu = NOT est_lu WHERE id_message = ?', [req.params.id]);
    res.json({ message: 'Statut du message mis à jour.' });
  } catch {
    res.status(500).json({ message: 'Erreur lors de la mise à jour.' });
  }
};

export const deleteMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    await pool.query<ResultSetHeader>('DELETE FROM MESSAGE WHERE id_message = ?', [req.params.id]);
    res.json({ message: 'Message supprimé.' });
  } catch {
    res.status(500).json({ message: 'Erreur lors de la suppression.' });
  }
};