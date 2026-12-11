CREATE DATABASE IF NOT EXISTS portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_db;

-- 1. Table ADMINISTRATEUR
CREATE TABLE IF NOT EXISTS ADMINISTRATEUR (
  id_admin INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  mot_de_passe_hash VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(255),
  bio TEXT,
  url_cv VARCHAR(255)
);

-- 2. Table CATEGORIE
CREATE TABLE IF NOT EXISTS CATEGORIE (
  id_categorie INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL UNIQUE
);

-- 3. Table COMPETENCE
CREATE TABLE IF NOT EXISTS COMPETENCE (
  id_competence INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  niveau_maitrise INT DEFAULT 50,
  icone VARCHAR(100),
  id_categorie INT NOT NULL,
  FOREIGN KEY (id_categorie) REFERENCES CATEGORIE(id_categorie) ON DELETE CASCADE
);

-- 4. Table PROJET
CREATE TABLE IF NOT EXISTS PROJET (
  id_projet INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  date_realisation DATE,
  image_url VARCHAR(255),
  lien_github VARCHAR(255),
  lien_demo VARCHAR(255),
  est_en_avant BOOLEAN DEFAULT FALSE
);

-- 5. Table d'association PROJET_COMPETENCE
CREATE TABLE IF NOT EXISTS PROJET_COMPETENCE (
  id_projet INT NOT NULL,
  id_competence INT NOT NULL,
  PRIMARY KEY (id_projet, id_competence),
  FOREIGN KEY (id_projet) REFERENCES PROJET(id_projet) ON DELETE CASCADE,
  FOREIGN KEY (id_competence) REFERENCES COMPETENCE(id_competence) ON DELETE CASCADE
);

-- 6. Table MESSAGE
CREATE TABLE IF NOT EXISTS MESSAGE (
  id_message INT AUTO_INCREMENT PRIMARY KEY,
  nom_expediteur VARCHAR(100) NOT NULL,
  email_expediteur VARCHAR(150) NOT NULL,
  sujet VARCHAR(150),
  contenu TEXT NOT NULL,
  date_envoi DATETIME DEFAULT CURRENT_TIMESTAMP,
  est_lu BOOLEAN DEFAULT FALSE
);

-- ==========================================
-- JEU DE DONNÉES INITIAL
-- ==========================================

INSERT INTO ADMINISTRATEUR (nom, email, mot_de_passe_hash, bio, url_cv) VALUES
('Dorian Seiller', 'dorian@portfolio.fr', '$2b$10$IyRIHPq5SUGZOX2Vw3YBUOgQWfs.fuSliWi9/BJjhJ0wljnAl8HQ', 'Développeur Fullstack passionné par Node.js, TypeScript et React.', '/cv-dorian-seiller.pdf');

INSERT INTO CATEGORIE (nom) VALUES 
('Frontend'), 
('Backend'), 
('Base de données & DevOps');

INSERT INTO COMPETENCE (nom, niveau_maitrise, icone, id_categorie) VALUES
('React', 85, 'react', 1),
('TypeScript', 80, 'typescript', 1),
('Node.js / Express', 85, 'nodejs', 2),
('MySQL', 80, 'mysql', 3),
('Docker', 75, 'docker', 3);

INSERT INTO PROJET (titre, description, date_realisation, lien_github, est_en_avant) VALUES
('Portfolio Fullstack MVC', 'Application portfolio complète avec API REST sécurisée JWT, base relationnelle MySQL sous Docker et interface React TypeScript.', '2026-11-26', 'https://github.com/dorian/portfolio', TRUE),
('Gestionnaire de Tâches API', 'API RESTful développée avec Express et validation stricte des entrées utilisateurs.', '2026-09-15', 'https://github.com/dorian/task-api', FALSE);

INSERT INTO PROJET_COMPETENCE (id_projet, id_competence) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5),
(2, 3), (2, 4);