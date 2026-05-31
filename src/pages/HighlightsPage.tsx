import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Player, Highlight } from '../types';
import HighlightsGallery from '../components/HighlightsGallery';
import { motion } from 'framer-motion';
import { Film, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HighlightsPage() {
  const [players] = useLocalStorage<Player[]>('scoutelite_players', []);
  const [highlights] = useLocalStorage<Highlight[]>('scoutelite_highlights', []);

  const playerStubs = players.map(p => ({ id: p.id, name: p.name }));

  return (
    <main className="pt-24 min-h-screen px-4 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6"
            style={{ border: '1px solid rgba(0,212,255,0.3)' }}>
            <Film size={14} className="text-electric" />
            <span className="text-electric text-xs font-semibold tracking-widest uppercase"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Video & Photo Gallery
            </span>
          </div>
          <h1
            className="text-6xl md:text-7xl font-bold mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
          >
            <span className="text-white">ATHLETE </span>
            <span className="text-gradient-electric">HIGHLIGHTS</span>
          </h1>
          <div className="section-divider mb-6" />
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Watch real-time embedded YouTube and Vimeo highlight reels. Filter by sport, athlete, or media type.
          </p>
        </motion.div>

        {/* Gallery */}
        {highlights.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-8xl mb-6">🎬</div>
            <h2
              className="text-3xl font-bold text-white/40 mb-3"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              No Highlights Yet
            </h2>
            <p className="text-white/25 mb-8">Upload your first video or image highlight.</p>
            <Link
              to="/admin"
              className="btn-electric inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              <LinkIcon size={18} />
              Upload First Highlight
            </Link>
          </div>
        ) : (
          <HighlightsGallery highlights={highlights} players={playerStubs} />
        )}
      </div>
    </main>
  );
}
