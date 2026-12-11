import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Category, Message, Profile, Project, Skill } from '../types/portfolio';

export default function Admin() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // États Profil (Home)
  const [profile, setProfile] = useState<Profile>({
    nom: 'Dorian Seiller',
    bio: '',
    avatar_url: '',
    url_cv: '',
  });
  const [profileMsg, setProfileMsg] = useState('');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // États Projets, Compétences, Messages
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  // Formulaire Projet (ajout ou édition)
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState({
    titre: '',
    description: '',
    technologies: '',
    lien_github: '',
    lien_demo: '',
    image_url: '',
    est_vedette: false,
  });
  const [uploadingProjectImg, setUploadingProjectImg] = useState(false);

  // Formulaire Compétence
  const [newSkill, setNewSkill] = useState({ nom: '', niveau_maitrise: 80, id_categorie: 1 });

  const loadData = async () => {
    const [prof, p, s, c, m] = await Promise.all([
      api.get('/profile'),
      api.get('/projects'),
      api.get('/skills'),
      api.get('/categories'),
      api.get('/messages'),
    ]);
    if (prof.data) {
      setProfile({
        nom: prof.data.nom || '',
        bio: prof.data.bio || '',
        avatar_url: prof.data.avatar_url || '',
        url_cv: prof.data.url_cv || '',
      });
    }
    setProjects(p.data);
    setSkills(s.data);
    setCategories(c.data);
    setMessages(m.data);
  };

  useEffect(() => {
    if (token) loadData().catch(() => handleLogout());
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setError('');
    } catch {
      setError('Identifiants invalides.');
    }
  };

  const handleLogout = async () => {
    await api.post('/auth/logout').catch(() => {});
    localStorage.removeItem('token');
    setToken(null);
  };

  // Upload d'une image générique (avatar ou projet)
  const uploadImageFile = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.url;
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingAvatar(true);
      const url = await uploadImageFile(file);
      if (url) setProfile((prev) => ({ ...prev, avatar_url: url }));
    } catch {
      alert("Erreur lors de l'envoi de la photo de profil.");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put('/profile', profile);
      setProfileMsg('Profil et page d’accueil mis à jour !');
      setTimeout(() => setProfileMsg(''), 3000);
    } catch {
      alert('Erreur lors de la sauvegarde du profil.');
    }
  };

  const handleProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingProjectImg(true);
      const url = await uploadImageFile(file);
      if (url) setProjectForm((prev) => ({ ...prev, image_url: url }));
    } catch {
      alert("Erreur lors de l'envoi de l'image du projet.");
    } finally {
      setUploadingProjectImg(false);
    }
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjectForm({
      titre: '',
      description: '',
      technologies: '',
      lien_github: '',
      lien_demo: '',
      image_url: '',
      est_vedette: false,
    });
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProjectId) {
      await api.put(`/projects/${editingProjectId}`, projectForm);
    } else {
      await api.post('/projects', projectForm);
    }
    resetProjectForm();
    loadData();
  };

  const startEditProject = (p: Project) => {
    setEditingProjectId(p.id_projet);
    setProjectForm({
      titre: p.titre,
      description: p.description,
      technologies: p.technologies || '',
      lien_github: p.lien_github || '',
      lien_demo: p.lien_demo || '',
      image_url: p.image_url || '',
      est_vedette: Boolean(p.est_vedette),
    });
  };

  const handleToggleFeatured = async (p: Project) => {
    const nextValue = !Boolean(p.est_vedette);
    await api.patch(`/projects/${p.id_projet}/featured`, { est_vedette: nextValue });
    loadData();
  };

  if (!token) {
    return (
      <div className="container" style={{ maxWidth: '420px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '1rem' }}>Connexion Administrateur</h2>
          <form onSubmit={handleLogin}>
            <input className="input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="input" type="password" required placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="btn" type="submit" style={{ width: '100%' }}>Se connecter</button>
            {error && <p style={{ color: '#f87171', marginTop: '0.8rem' }}>{error}</p>}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Tableau de bord Admin</h1>
        <button className="btn btn-danger" onClick={handleLogout}>Déconnexion</button>
      </div>

      {/* 1. PROFIL & TEXTE PAGE D'ACCUEIL */}
      <section className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Profil & Page d’accueil</h2>
        <form onSubmit={handleSaveProfile}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1rem' }}>
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt="Avatar"
                style={{ width: '76px', height: '76px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #38bdf8' }}
              />
            ) : (
              <div style={{ width: '76px', height: '76px', borderRadius: '50%', background: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                Photo
              </div>
            )}
            <div>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
                Changer la photo de profil :
              </label>
              <input type="file" accept="image/*" onChange={handleAvatarUpload} disabled={uploadingAvatar} />
              {uploadingAvatar && <span style={{ marginLeft: '0.5rem', color: '#38bdf8' }}>Upload en cours...</span>}
            </div>
          </div>

          <input
            className="input"
            required
            placeholder="Nom affiché"
            value={profile.nom}
            onChange={(e) => setProfile({ ...profile, nom: e.target.value })}
          />
          <textarea
            className="input"
            rows={4}
            required
            placeholder="Texte de présentation sur la page d'accueil (bio)"
            value={profile.bio || ''}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          />
          <input
            className="input"
            placeholder="Lien vers le CV (URL)"
            value={profile.url_cv || ''}
            onChange={(e) => setProfile({ ...profile, url_cv: e.target.value })}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn" type="submit">Enregistrer le profil</button>
            {profileMsg && <span style={{ color: '#4ade80' }}>{profileMsg}</span>}
          </div>
        </form>
      </section>

      {/* 2. PROJETS (AJOUT / MODIFICATION / UPLOAD IMAGE / SÉLECTION ACCUEIL) */}
      <section className="card" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>
          {editingProjectId ? 'Modifier le Projet' : 'Ajouter un Projet'}
        </h2>
        <form onSubmit={handleSaveProject}>
          <input
            className="input"
            required
            placeholder="Titre du projet"
            value={projectForm.titre}
            onChange={(e) => setProjectForm({ ...projectForm, titre: e.target.value })}
          />
          <textarea
            className="input"
            required
            placeholder="Description"
            value={projectForm.description}
            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
          />
          <input
            className="input"
            placeholder="Technologies (ex: React, Node.js, MySQL)"
            value={projectForm.technologies}
            onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
          />
          <input
            className="input"
            placeholder="Lien GitHub"
            value={projectForm.lien_github}
            onChange={(e) => setProjectForm({ ...projectForm, lien_github: e.target.value })}
          />
          <input
            className="input"
            placeholder="Lien Démo (optionnel)"
            value={projectForm.lien_demo}
            onChange={(e) => setProjectForm({ ...projectForm, lien_demo: e.target.value })}
          />

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
              Image du projet :
            </label>
            <input type="file" accept="image/*" onChange={handleProjectImageUpload} disabled={uploadingProjectImg} />
            {uploadingProjectImg && <span style={{ marginLeft: '0.5rem', color: '#38bdf8' }}>Upload en cours...</span>}
            {projectForm.image_url && (
              <div style={{ marginTop: '0.6rem' }}>
                <img
                  src={projectForm.image_url}
                  alt="Aperçu projet"
                  style={{ maxHeight: '110px', borderRadius: '8px', border: '1px solid #334155' }}
                />
              </div>
            )}
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={projectForm.est_vedette}
              onChange={(e) => setProjectForm({ ...projectForm, est_vedette: e.target.checked })}
            />
            <span>Afficher ce projet sur la page d’accueil</span>
          </label>

          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <button className="btn" type="submit">
              {editingProjectId ? 'Mettre à jour' : 'Ajouter le projet'}
            </button>
            {editingProjectId && (
              <button className="btn btn-secondary" type="button" onClick={resetProjectForm}>
                Annuler
              </button>
            )}
          </div>
        </form>

        {/* Liste des projets existants */}
        <div style={{ marginTop: '1.8rem' }}>
          {projects.map((p) => {
            const isFeatured = Boolean(p.est_vedette);
            return (
              <div
                key={p.id_projet}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.8rem 0',
                  borderBottom: '1px solid #334155',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                  {p.image_url && (
                    <img
                      src={p.image_url}
                      alt={p.titre}
                      style={{ width: '54px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                    />
                  )}
                  <div>
                    <strong>{p.titre}</strong>
                    {p.technologies && (
                      <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{p.technologies}</div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={isFeatured ? 'btn' : 'btn btn-secondary'}
                    onClick={() => handleToggleFeatured(p)}
                    title="Afficher ou retirer de la page d'accueil"
                  >
                    {isFeatured ? '★ Sur l’accueil' : '☆ Mettre à l’accueil'}
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => startEditProject(p)}>
                    Modifier
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={async () => {
                      await api.delete(`/projects/${p.id_projet}`);
                      loadData();
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. COMPÉTENCES */}
      <section className="card" style={{ marginBottom: '2rem' }}>
        <h2>Ajouter une Compétence</h2>
        <form onSubmit={async (e) => {
          e.preventDefault();
          await api.post('/skills', newSkill);
          setNewSkill({ nom: '', niveau_maitrise: 80, id_categorie: 1 });
          loadData();
        }}>
          <input className="input" required placeholder="Nom (ex: Docker)" value={newSkill.nom} onChange={(e) => setNewSkill({ ...newSkill, nom: e.target.value })} />
          <input className="input" type="number" min={0} max={100} value={newSkill.niveau_maitrise} onChange={(e) => setNewSkill({ ...newSkill, niveau_maitrise: Number(e.target.value) })} />
          <select className="input" value={newSkill.id_categorie} onChange={(e) => setNewSkill({ ...newSkill, id_categorie: Number(e.target.value) })}>
            {categories.map((c) => <option key={c.id_categorie} value={c.id_categorie}>{c.nom}</option>)}
          </select>
          <button className="btn" type="submit">Ajouter la compétence</button>
        </form>
        <div style={{ marginTop: '1.5rem' }}>
          {skills.map((s) => (
            <div key={s.id_competence} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #334155' }}>
              <span>{s.nom} ({s.niveau_maitrise}%) — {s.categorie_nom}</span>
              <button className="btn btn-danger" onClick={async () => { await api.delete(`/skills/${s.id_competence}`); loadData(); }}>Supprimer</button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. MESSAGES */}
      <section className="card">
        <h2>Messages reçus ({messages.length})</h2>
        {messages.map((m) => (
          <div key={m.id_message} style={{ padding: '1rem 0', borderBottom: '1px solid #334155' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{m.nom_expediteur} ({m.email_expediteur}) — {m.sujet}</strong>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-secondary" onClick={async () => { await api.patch(`/messages/${m.id_message}/read`); loadData(); }}>
                  {m.est_lu ? 'Lu ✓' : 'Marquer lu'}
                </button>
                <button className="btn btn-danger" onClick={async () => { await api.delete(`/messages/${m.id_message}`); loadData(); }}>Supprimer</button>
              </div>
            </div>
            <p style={{ color: '#cbd5e1', marginTop: '0.5rem' }}>{m.contenu}</p>
          </div>
        ))}
      </section>
    </div>
  );
}