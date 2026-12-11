import type { Project } from '../types/portfolio';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{project.titre}</h2>
        <p style={{ margin: '1rem 0', color: '#cbd5e1' }}>{project.description}</p>
        {project.technologies && (
          <p style={{ marginBottom: '1rem' }}>
            <strong>Technologies :</strong> {project.technologies}
          </p>
        )}
        <div style={{ display: 'flex', gap: '1rem' }}>
          {project.lien_github && (
            <a href={project.lien_github} target="_blank" rel="noreferrer" className="btn">
              Code GitHub
            </a>
          )}
          {project.lien_demo && (
            <a href={project.lien_demo} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Démo Live
            </a>
          )}
          <button className="btn btn-danger" onClick={onClose}>
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}