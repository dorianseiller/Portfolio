-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Hôte : db:3306
-- Généré le : ven. 11 déc. 2026 à 14:39
-- Version du serveur : 26.10.0
-- Version de PHP : 8.3.36

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `portfolio_db`
--

-- --------------------------------------------------------

--
-- Structure de la table `ADMINISTRATEUR`
--

CREATE TABLE `ADMINISTRATEUR` (
  `id_admin` int NOT NULL,
  `nom` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mot_de_passe_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `avatar_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bio` text COLLATE utf8mb4_unicode_ci,
  `url_cv` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `ADMINISTRATEUR`
--

INSERT INTO `ADMINISTRATEUR` (`id_admin`, `nom`, `email`, `mot_de_passe_hash`, `avatar_url`, `bio`, `url_cv`) VALUES
(1, 'Dorian Seiller', 'dorian@portfolio.fr', '$2b$10$2TRrCI34JKjPYMuW4uoLBOqW5SiD8CA/m8BDL.SvDo034mO2HhveS', NULL, 'Développeur Fullstack passionné par Node.js, TypeScript et React.', '/cv-dorian-seiller.pdf');

-- --------------------------------------------------------

--
-- Structure de la table `CATEGORIE`
--

CREATE TABLE `CATEGORIE` (
  `id_categorie` int NOT NULL,
  `nom` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `CATEGORIE`
--

INSERT INTO `CATEGORIE` (`id_categorie`, `nom`) VALUES
(1, 'Frontend'),
(2, 'Backend'),
(3, 'Base de données & DevOps');

-- --------------------------------------------------------

--
-- Structure de la table `COMPETENCE`
--

CREATE TABLE `COMPETENCE` (
  `id_competence` int NOT NULL,
  `nom` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `niveau_maitrise` int DEFAULT NULL,
  `icone` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `id_categorie` int NOT NULL
) ;

--
-- Déchargement des données de la table `COMPETENCE`
--

INSERT INTO `COMPETENCE` (`id_competence`, `nom`, `niveau_maitrise`, `icone`, `id_categorie`) VALUES
(1, 'React', 85, 'react', 1),
(2, 'TypeScript', 80, 'typescript', 1),
(3, 'Node.js / Express', 85, 'nodejs', 2),
(4, 'MySQL', 80, 'mysql', 3),
(5, 'Docker', 75, 'docker', 3);

-- --------------------------------------------------------

--
-- Structure de la table `MEDIAS`
--

CREATE TABLE `MEDIAS` (
  `id_media` int NOT NULL,
  `titre` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_usage` enum('avatar','projet','autre') COLLATE utf8mb4_unicode_ci DEFAULT 'projet',
  `id_projet` int DEFAULT NULL,
  `date_ajout` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `MESSAGE`
--

CREATE TABLE `MESSAGE` (
  `id_message` int NOT NULL,
  `nom_expediteur` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_expediteur` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sujet` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contenu` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_envoi` datetime DEFAULT CURRENT_TIMESTAMP,
  `est_lu` tinyint(1) DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `PROFIL`
--

CREATE TABLE `PROFIL` (
  `id_profil` int NOT NULL DEFAULT '1',
  `nom` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Dorian Seiller',
  `bio` text COLLATE utf8mb4_unicode_ci,
  `avatar_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `url_cv` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `PROFIL`
--

INSERT INTO `PROFIL` (`id_profil`, `nom`, `bio`, `avatar_url`, `url_cv`) VALUES
(1, 'Dorian Seiller', 'Développeur Fullstack passionné par Node.js, TypeScript et React.\n', 'http://localhost:5000/uploads/1796983084483-633246130.avif', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `PROJET`
--

CREATE TABLE `PROJET` (
  `id_projet` int NOT NULL,
  `titre` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `date_realisation` date DEFAULT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lien_github` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lien_demo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `est_en_avant` tinyint(1) DEFAULT '0',
  `est_vedette` tinyint(1) DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `PROJET`
--

INSERT INTO `PROJET` (`id_projet`, `titre`, `description`, `date_realisation`, `image_url`, `lien_github`, `lien_demo`, `est_en_avant`, `est_vedette`) VALUES
(1, 'Portfolio Fullstack MVC', 'Application portfolio complète avec API REST sécurisée JWT, base relationnelle MySQL sous Docker et interface React TypeScript.', '2026-11-26', NULL, 'https://github.com/dorian/portfolio', NULL, 1, 0),
(2, 'Gestionnaire de Tâches API', 'API RESTful développée avec Express et validation stricte des entrées utilisateurs.', '2026-09-15', NULL, 'https://github.com/dorian/task-api', NULL, 0, 0),
(3, 'qs', 'qsc', NULL, NULL, 'qsc', NULL, 0, 0),
(4, 'qsc', 'qsc', NULL, NULL, 'qsc', NULL, 0, 0),
(5, 'qsc', 'qsc', NULL, NULL, 'qsc', NULL, 0, 0),
(6, 'qsc', 'qsc', NULL, NULL, 'sqc', NULL, 0, 0),
(7, 'qsc', 'sqc', NULL, NULL, 'sqc', NULL, 0, 0),
(8, 'qsc', 'qsc', NULL, NULL, 'qsc', NULL, 0, 0),
(9, 'cqsc', 'qsc', NULL, NULL, 'qsc', NULL, 0, 0);

-- --------------------------------------------------------

--
-- Structure de la table `PROJET_COMPETENCE`
--

CREATE TABLE `PROJET_COMPETENCE` (
  `id_projet` int NOT NULL,
  `id_competence` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `PROJET_COMPETENCE`
--

INSERT INTO `PROJET_COMPETENCE` (`id_projet`, `id_competence`) VALUES
(1, 1),
(1, 2),
(1, 3),
(2, 3),
(1, 4),
(2, 4),
(1, 5);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `ADMINISTRATEUR`
--
ALTER TABLE `ADMINISTRATEUR`
  ADD PRIMARY KEY (`id_admin`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Index pour la table `CATEGORIE`
--
ALTER TABLE `CATEGORIE`
  ADD PRIMARY KEY (`id_categorie`);

--
-- Index pour la table `COMPETENCE`
--
ALTER TABLE `COMPETENCE`
  ADD PRIMARY KEY (`id_competence`),
  ADD KEY `id_categorie` (`id_categorie`);

--
-- Index pour la table `MEDIAS`
--
ALTER TABLE `MEDIAS`
  ADD PRIMARY KEY (`id_media`),
  ADD KEY `id_projet` (`id_projet`);

--
-- Index pour la table `MESSAGE`
--
ALTER TABLE `MESSAGE`
  ADD PRIMARY KEY (`id_message`);

--
-- Index pour la table `PROFIL`
--
ALTER TABLE `PROFIL`
  ADD PRIMARY KEY (`id_profil`);

--
-- Index pour la table `PROJET`
--
ALTER TABLE `PROJET`
  ADD PRIMARY KEY (`id_projet`);

--
-- Index pour la table `PROJET_COMPETENCE`
--
ALTER TABLE `PROJET_COMPETENCE`
  ADD PRIMARY KEY (`id_projet`,`id_competence`),
  ADD KEY `id_competence` (`id_competence`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `ADMINISTRATEUR`
--
ALTER TABLE `ADMINISTRATEUR`
  MODIFY `id_admin` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT pour la table `CATEGORIE`
--
ALTER TABLE `CATEGORIE`
  MODIFY `id_categorie` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `COMPETENCE`
--
ALTER TABLE `COMPETENCE`
  MODIFY `id_competence` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `MEDIAS`
--
ALTER TABLE `MEDIAS`
  MODIFY `id_media` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `MESSAGE`
--
ALTER TABLE `MESSAGE`
  MODIFY `id_message` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `PROJET`
--
ALTER TABLE `PROJET`
  MODIFY `id_projet` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `COMPETENCE`
--
ALTER TABLE `COMPETENCE`
  ADD CONSTRAINT `COMPETENCE_ibfk_1` FOREIGN KEY (`id_categorie`) REFERENCES `CATEGORIE` (`id_categorie`) ON DELETE CASCADE;

--
-- Contraintes pour la table `MEDIAS`
--
ALTER TABLE `MEDIAS`
  ADD CONSTRAINT `MEDIAS_ibfk_1` FOREIGN KEY (`id_projet`) REFERENCES `PROJET` (`id_projet`) ON DELETE SET NULL;

--
-- Contraintes pour la table `PROJET_COMPETENCE`
--
ALTER TABLE `PROJET_COMPETENCE`
  ADD CONSTRAINT `PROJET_COMPETENCE_ibfk_1` FOREIGN KEY (`id_projet`) REFERENCES `PROJET` (`id_projet`) ON DELETE CASCADE,
  ADD CONSTRAINT `PROJET_COMPETENCE_ibfk_2` FOREIGN KEY (`id_competence`) REFERENCES `COMPETENCE` (`id_competence`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
