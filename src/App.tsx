import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Footer from './components/Footer';
import SalesDemo from './components/demos/SalesDemo';
import LanguageProvider from './i18n/LanguageProvider';
import './styles/animations.css';

function MainContent() {
  return (
    <>
      <main>
        <Hero />
        <Skills />
        <Certifications />
        <Projects />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-deep text-ink font-sans">
          <Navbar />
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/demo/sales-dashboard" element={<SalesDemo />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;