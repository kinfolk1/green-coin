import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import PlayersPage from './pages/PlayersPage';
import HighlightsPage from './pages/HighlightsPage';
import AdminPage from './pages/AdminPage';
import { seedDemoData } from './data/demoData';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    seedDemoData();
  }, []);

  return (
    <Router>
      <div className="min-h-screen" style={{ backgroundColor: '#0a0a0f' }}>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/players" element={<PlayersPage />} />
          <Route path="/highlights" element={<HighlightsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </Router>
  );
}
