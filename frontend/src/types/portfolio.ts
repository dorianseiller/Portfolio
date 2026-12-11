export interface Profile {
  id_profil?: number;
  id_admin?: number;
  nom: string;
  email?: string;
  avatar_url?: string;
  bio?: string;
  url_cv?: string;
}

export interface Skill {
  id_competence: number;
  nom: string;
  niveau_maitrise: number;
  icone?: string;
  id_categorie: number;
  categorie_nom: string;
}

export interface Category {
  id_categorie: number;
  nom: string;
}

export interface Project {
  id_projet: number;
  titre: string;
  description: string;
  date_realisation?: string;
  image_url?: string;
  lien_github?: string;
  lien_demo?: string;
  est_en_avant?: number;
  est_vedette?: boolean | number;
  technologies?: string;
}

export interface Message {
  id_message: number;
  nom_expediteur: string;
  email_expediteur: string;
  sujet: string;
  contenu: string;
  date_envoi: string;
  est_lu: number;
}