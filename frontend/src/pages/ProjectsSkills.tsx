import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Project, Skill } from '../types/portfolio';
import ProjectModal from '../components/ProjectModal';
import ScrollRevealItem from '../components/ScrollRevealItem';

export default function ProjectsSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    api.get('/skills').then((res) => setSkills(res.data)).catch(console.error);
    api.get('/projects').then((res) => setProjects(res.data)).catch(console.error);
  }, []);

  const skillsByCategory = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const cat = skill.categorie_nom || 'Autres';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <div className="container">
      {/* Section Compétences */}
      <section style={{ marginBottom: '5rem' }}>
        <ScrollRevealItem direction="bottom">
          <h1 style={{ marginBottom: '1.8rem' }}>Mes Compétences</h1>
        </ScrollRevealItem>

        <div className="grid">
          {Object.entries(skillsByCategory).map(([category, categorySkills], index) => (
            <ScrollRevealItem key={category} direction="bottom" delay={index * 100}>
              <div className="card" style={{ height: '100%' }}>
                <h3 style={{ color: '#7c3aed', marginBottom: '1rem' }}>{category}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {categorySkills.map((skill) => (
                    <span
                      key={skill.id_competence}
                      className="badge"
                      style={{ fontSize: '0.95rem', padding: '0.4rem 0.9rem' }}
                    >
                      {skill.nom}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollRevealItem>
          ))}
        </div>
      </section>

      {/* Section Projets en quinconce */}
      <section style={{ marginBottom: '5rem' }}>
        <ScrollRevealItem direction="bottom">
          <h1 style={{ marginBottom: '2.5rem' }}>Mes Projets</h1>
        </ScrollRevealItem>

        <div className="staggered-projects">
          {projects.map((proj, index) => {
            const isEven = index % 2 === 0;

            return (
              <ScrollRevealItem
                key={proj.id_projet}
                direction={isEven ? 'left' : 'right'}
                className={`staggered-row ${isEven ? 'row-left' : 'row-right'}`}
              >
                {/* Visuel du projet (à gauche si pair, à droite si impair) */}
                <div
                  className="staggered-visual"
                  style={{ overflow: 'hidden', padding: proj.image_url ? 0 : undefined }}
                >
                  {proj.image_url ? (
                    <img
                      src={proj.image_url}
                      alt={proj.titre}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <span
                      style={{
                        width: '68px',
                        height: '68px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                        color: '#fff',
                        fontWeight: 800,
                        fontSize: '1.6rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(124, 58, 237, 0.3)',
                      }}
                    >
                      {proj.titre.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Texte explicatif (à droite si pair, à gauche si impair) */}
                <div className="staggered-text">
                  {proj.technologies && (
                    <p
                      style={{
                        fontSize: '0.82rem',
                        color: '#7c3aed',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: '0.4rem',
                      }}
                    >
                      {proj.technologies}
                    </p>
                  )}

                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.7rem' }}>{proj.titre}</h3>
                  <p style={{ color: '#4b5563', lineHeight: 1.65 }}>{proj.description}</p>

                  <div className="staggered-actions">
                    <button className="btn" onClick={() => setSelectedProject(proj)}>
                      Détails
                    </button>
                    {proj.lien_github && (
                      <a
                        href={proj.lien_github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </ScrollRevealItem>
            );
          })}
        </div>
      </section>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}