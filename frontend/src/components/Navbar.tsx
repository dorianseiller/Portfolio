import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#5b21b6' }}>
        Dorian Seiller
      </Link>
      <div className="nav-links">
        <Link to="/home">Accueil</Link>
        <Link to="/projets-skills">Projets & Compétences</Link>
        <Link to="/contact">Me contacter</Link>
        <Link to="/admin" className="btn">Administration</Link>
      </div>
    </nav>
  );
}