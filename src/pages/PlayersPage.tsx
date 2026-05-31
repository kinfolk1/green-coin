import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Player } from '../types';
import PlayerGrid from '../components/PlayerGrid';
import SportTimeline from '../components/SportTimeline';
import { motion } from 'framer-motion';
import { Users, Clock, ChevronDown, ChevronUp } from 'lucide-react';

export default function PlayersPage() {
  const [players] = useLocalStorage<Player[]>('scoutelite_players', []);
  const [showTimelines, setShowTimelines] = useState(false);

  const multiSportPlayers = players.filter(p => p.sports.length > 1);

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
          <div className="inline-flex items-center gap-2 glass-gold rounded-full px-5 py-2 mb-6">
            <Users size={14} className="text-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Elite Roster
            </span>
          </div>
          <h1
            className="text-6xl md:text-7xl font-bold mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
          >
            <span className="text-white">OUR </span>
            <span className="text-gradient-gold">ATHLETES</span>
          </h1>
          <div className="section-divider mb-6" />
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Hover any card for a full 360° reveal — stats, bio, and complete player profile on the flip side.
          </p>
        </motion.div>

        {/* Player Grid */}
        {players.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-8xl mb-6">🏆</div>
            <h2 className="text-3xl font-bold text-white/40 mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              No Athletes Yet
            </h2>
            <p className="text-white/25 mb-8">Be the first to add a player to ScoutElite.</p>
            <a
              href="/admin"
              className="btn-gold inline-flex items-center gap-2 text-black font-bold px-8 py-4 rounded-xl"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              <Users size={18} />
              Add First Athlete
            </a>
          </div>
        ) : (
          <PlayerGrid players={players} />
        )}

        {/* Multi-Sport Timelines */}
        {multiSportPlayers.length > 0 && (
          <div className="mt-24">
            <div className="text-center mb-8">
              <button
                onClick={() => setShowTimelines(!showTimelines)}
                className="inline-flex items-center gap-3 glass-gold text-gold font-bold px-8 py-4 rounded-xl hover:gold-glow-strong transition-all border border-gold/30"
                style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.08em' }}
              >
                <Clock size={18} />
                {showTimelines ? 'Hide' : 'View'} Sports Timelines
                {showTimelines ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>

            {showTimelines && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-12"
              >
                {multiSportPlayers.map((player, idx) => (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass rounded-2xl p-6 md:p-8 border border-white/10"
                  >
                    <SportTimeline player={player} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
