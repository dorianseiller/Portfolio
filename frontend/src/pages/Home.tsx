import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import type { Profile, Project } from '../types/portfolio';
import ScrollRevealItem from '../components/ScrollRevealItem';

const FORMATIONS = [
  {
    periode: '2026 - 2027',
    titre: '3W Academy — 2ème année Développement Web',
    description: 'Formation en développement web fullstack à Paris 14ème.',
    badge: '3WA\n2ème année',
    // Tu peux aussi mettre une image dans public/ (ex: image: '/3wa.png')
    image: '',
  },
  {
    periode: '2025 - 2026',
    titre: '3W Academy — 1ère année Développement Web',
    description: 'Apprentissage des fondamentaux du développement web front-end et back-end à Paris 14ème.',
    badge: '3WA\n1ère année',
    image: '',
  },
  {
    periode: '2024 - 2025',
    titre: 'L1 Licence Histoire — UVSQ',
    description: 'Première année de Licence d’Histoire à l’Université de Versailles Saint-Quentin-en-Yvelines (Université Paris-Saclay).',
    badge: 'UVSQ\nParis-Saclay',
    image: '',
  },
  {
    periode: '2024',
    titre: 'Baccalauréat Général',
    description: 'Obtention du Baccalauréat général au Lycée Montesquieu, Le Plessis-Robinson (92350).',
    badge: 'BAC\n2024',
    image: '',
  },
];

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/profile').then((res) => setProfile(res.data)).catch(console.error);
    api.get('/projects').then((res) => {
      const featured = res.data.filter((p: Project) => Boolean(p.est_vedette));
      setProjects(featured.length > 0 ? featured.slice(0, 3) : res.data.slice(0, 3));
    }).catch(console.error);
  }, []);

  return (
    <div className="container">
      {/* Section Présentation + Photo de profil */}
      <section className="card" style={{ textAlign: 'center', padding: '3.5rem 2rem', marginBottom: '4rem' }}>
        <div
          style={{
            width: '150px',
            height: '150px',
            margin: '0 auto 1.5rem',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid #7c3aed',
            boxShadow: '0 8px 24px rgba(124, 58, 237, 0.2)',
            background: '#f3e8ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {profile?.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.nom || 'Dorian Seiller'}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <img
              src="/photo.jpg"
              alt="Dorian Seiller"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML =
                  '<span style="font-size: 2.5rem; font-weight: 800; color: #7c3aed;">DS</span>';
              }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>

        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#1e1b4b' }}>
          {profile?.nom || 'Dorian Seiller'}
        </h1>

        <p style={{ color: '#4b5563', fontSize: '1.15rem', maxWidth: '650px', margin: '0 auto 2rem' }}>
          {profile?.bio || 'Développeur Fullstack passionné par Node.js, TypeScript et React.'}
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/projets-skills" className="btn">
            Voir mes projets & compétences
          </Link>
          {profile?.url_cv && (
            <a href={profile.url_cv} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Télécharger mon CV
            </a>
          )}
          <Link to="/contact" className="btn btn-secondary">
            Me contacter
          </Link>
        </div>
      </section>

      {/* Section Formation (Timeline verticale alternée) */}
      <section className="timeline-section">
        <ScrollRevealItem direction="bottom">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ color: '#1e1b4b', fontSize: '2rem', letterSpacing: '0.04em', marginBottom: '0.5rem' }}>
              FORMATION
            </h2>
            <p style={{ color: '#6b7280', fontStyle: 'italic', fontSize: '1.05rem' }}>
              Voici mon parcours depuis mes débuts jusqu’au développement web.
            </p>
          </div>
        </ScrollRevealItem>

        <div className="timeline-wrapper">
          {FORMATIONS.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <ScrollRevealItem
                key={item.titre}
                direction={isLeft ? 'left' : 'right'}
                className={`timeline-item ${isLeft ? 'left' : 'right'}`}
              >
                <div className="timeline-content">
                  <p style={{ fontWeight: 800, color: '#7c3aed', fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                    {item.periode}
                  </p>
                  <h3 style={{ fontWeight: 800, color: '#1e1b4b', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                    {item.titre}
                  </h3>
                  <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>

                <div className="timeline-circle">
                  {item.image ? (
                    <img src={item.image} alt={item.titre} />
                  ) : (
                    <div className="timeline-circle-badge" style={{ whiteSpace: 'pre-line' }}>
                      {item.badge}
                    </div>
                  )}
                </div>

                <div className="timeline-spacer" />
              </ScrollRevealItem>
            );
          })}

          <ScrollRevealItem direction="bottom" className="timeline-end">
            <div className="timeline-end-circle">
              Début
              <br />
              de mon
              <br />
              Parcours !
            </div>
          </ScrollRevealItem>
        </div>
      </section>

      {/* Aperçu des 3 premiers Projets en grille standard (3 colonnes alignées) */}
      {projects.length > 0 && (
        <section style={{ marginBottom: '4rem' }}>
          <ScrollRevealItem direction="bottom">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
              }}
            >
              <h2 style={{ color: '#1e1b4b', fontSize: '1.9rem' }}>Aperçu de mes projets</h2>
              <Link to="/projets-skills" style={{ fontWeight: 600 }}>
                Tout voir →
              </Link>
            </div>
          </ScrollRevealItem>

          <div className="grid">
            {projects.map((proj, index) => (
              <ScrollRevealItem
                key={proj.id_projet}
                direction="flip"
                delay={index * 120}
                style={{ height: '100%' }}
              >
                <div
                  onClick={() => navigate('/projets-skills')}
                  className="card home-project-card"
                  style={{
                    cursor: 'pointer',
                    padding: 0,
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* Visuel du projet en haut */}
                  <div
                    style={{
                      height: '190px',
                      background: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    {proj.image_url ? (
                      <img
                        src={proj.image_url}
                        alt={proj.titre}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <span style={{ color: '#7c3aed', fontWeight: 700, fontSize: '1.15rem' }}>
                        {proj.titre}
                      </span>
                    )}
                  </div>

                  {/* Contenu en bas */}
                  <div
                    style={{
                      padding: '1.5rem',
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      {proj.technologies && (
                        <p
                          style={{
                            fontSize: '0.8rem',
                            color: '#7c3aed',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            marginBottom: '0.4rem',
                          }}
                        >
                          {proj.technologies}
                        </p>
                      )}
                      <h3 style={{ marginBottom: '0.6rem', color: '#1e1b4b' }}>{proj.titre}</h3>
                      <p
                        style={{
                          color: '#4b5563',
                          fontSize: '0.95rem',
                          lineHeight: 1.55,
                          marginBottom: '1.2rem',
                        }}
                      >
                        {proj.description}
                      </p>
                    </div>

                    <span style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.95rem' }}>
                      Découvrir le projet →
                    </span>
                  </div>
                </div>
              </ScrollRevealItem>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}