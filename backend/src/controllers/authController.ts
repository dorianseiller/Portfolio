import { Request, Response } from 'express';
import { RowDataPacket } from 'mysql2';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../config/db';

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ message: 'Email et mot de passe requis.' });
    return;
  }

  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM ADMINISTRATEUR WHERE email = ?',
      [email]
    );
    if (rows.length === 0) {
      res.status(401).json({ message: 'Identifiants incorrects.' });
      return;
    }

    const admin = rows[0];
    const isMatch = await bcrypt.compare(password, admin.mot_de_passe_hash);
    if (!isMatch) {
      res.status(401).json({ message: 'Identifiants incorrects.' });
      return;
    }

    const token = jwt.sign(
      { id: admin.id_admin, email: admin.email },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      admin: { id: admin.id_admin, nom: admin.nom, email: admin.email }
    });
  } catch (error) {
    console.error('Erreur login:', error);
    res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
};

export const logout = (_req: Request, res: Response): void => {
  res.json({ message: 'Déconnexion réussie.' });
};