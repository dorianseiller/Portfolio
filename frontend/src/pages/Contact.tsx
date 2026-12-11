import { useState } from 'react';
import api from '../services/api';

export default function Contact() {
  const [contact, setContact] = useState({
    nom_expediteur: '',
    email_expediteur: '',
    sujet: '',
    contenu: '',
  });
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/contact', contact);
      setStatus({ type: 'success', text: 'Votre message a bien été envoyé !' });
      setContact({ nom_expediteur: '', email_expediteur: '', sujet: '', contenu: '' });
    } catch {
      setStatus({ type: 'error', text: 'Erreur lors de l’envoi du message. Réessayez.' });
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px' }}>
      <div className="card">
        <h1 style={{ marginBottom: '0.5rem' }}>Me contacter</h1>
        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
          Une question, une proposition de stage, d’alternance ou de projet ? Envoyez-moi un message.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            className="input"
            required
            placeholder="Votre nom"
            value={contact.nom_expediteur}
            onChange={(e) => setContact({ ...contact, nom_expediteur: e.target.value })}
          />
          <input
            className="input"
            type="email"
            required
            placeholder="Votre email"
            value={contact.email_expediteur}
            onChange={(e) => setContact({ ...contact, email_expediteur: e.target.value })}
          />
          <input
            className="input"
            placeholder="Sujet"
            value={contact.sujet}
            onChange={(e) => setContact({ ...contact, sujet: e.target.value })}
          />
          <textarea
            className="input"
            rows={5}
            required
            placeholder="Votre message"
            value={contact.contenu}
            onChange={(e) => setContact({ ...contact, contenu: e.target.value })}
          />
          <button className="btn" type="submit" style={{ width: '100%' }}>
            Envoyer le message
          </button>

          {status && (
            <p style={{ marginTop: '1rem', color: status.type === 'success' ? '#38bdf8' : '#f87171' }}>
              {status.text}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}