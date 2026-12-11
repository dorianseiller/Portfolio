import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import NetworkBackground from './components/NetworkBackground';
import Landing from './pages/Landing';
import Home from './pages/Home';
import ProjectsSkills from './pages/ProjectsSkills';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

function AppLayout() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <>
      {isLanding ? (
        <ParticleBackground text="Dorian" scatterOnStart={true} />
      ) : (
        <NetworkBackground />
      )}

      <div style={{ position: 'relative', zIndex: 1 }}>
        {!isLanding && <Navbar />}
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/projets-skills" element={<ProjectsSkills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: false,  
      mirror: true,
      offset: 80,
    });
  }, []);

  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}