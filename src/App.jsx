import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Header from './pages/Header.jsx';
import Portfolio from './pages/LandingPage.jsx';
import Footer from './pages/Footer.jsx';

function LegacyRedirect({ hash }) {
  return <Navigate to={`/#${hash}`} replace />;
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Header />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/about" element={<LegacyRedirect hash="about" />} />
        <Route path="/languages" element={<LegacyRedirect hash="skills" />} />
        <Route path="/projects" element={<LegacyRedirect hash="projects" />} />
        <Route path="/contacts" element={<LegacyRedirect hash="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
