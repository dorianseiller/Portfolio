import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14vh 1.5rem 10vh',
        textAlign: 'center',
      }}
    >
      <div>
        <p
          style={{
            fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
            fontWeight: 700,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#5b21b6',
          }}
        >
          En apprendre plus sur
        </p>
      </div>

      {/* Espace central laissé libre pour laisser apparaître "Dorian" en 3D */}

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <Link
          to="/home"
          className="btn"
          style={{
            fontSize: '1.05rem',
            padding: '0.85rem 2rem',
            borderRadius: '999px',
            boxShadow: '0 8px 25px rgba(124, 58, 237, 0.25)',
          }}
        >
          Entrer dans le portfolio →
        </Link>
      </div>
    </div>
  );
}