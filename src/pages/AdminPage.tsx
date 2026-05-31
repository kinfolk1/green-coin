import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Player, Highlight } from '../types';
import AdminPanel from '../components/AdminPanel';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, EyeOff } from 'lucide-react';

const ADMIN_PASSWORD = 'scout2024';

export default function AdminPage() {
  const [players, setPlayers] = useLocalStorage<Player[]>('scoutelite_players', []);
  const [highlights, setHighlights] = useLocalStorage<Highlight[]>('scoutelite_highlights', []);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password. Try "scout2024".');
      setPassword('');
    }
  };

  const addPlayer = (player: Player) => {
    setPlayers(prev => [player, ...prev]);
  };

  const addHighlight = (highlight: Highlight) => {
    setHighlights(prev => [highlight, ...prev]);
  };

  const deletePlayer = (id: string) => {
    setPlayers(prev => prev.filter(p => p.id !== id));
  };

  const deleteHighlight = (id: string) => {
    setHighlights(prev => prev.filter(h => h.id !== id));
  };

  return (
    <main className="pt-24 min-h-screen px-4 pb-16">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 glass-gold rounded-full px-5 py-2 mb-6">
            <Shield size={14} className="text-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Admin Access
            </span>
          </div>
          <h1
            className="text-6xl md:text-7xl font-bold mb-4"
            style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
          >
            <span className="text-white">ADMIN </span>
            <span className="text-gradient-gold">PANEL</span>
          </h1>
          <div className="section-divider mb-6" />
          {!authenticated && (
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              Enter your admin password to manage players, highlights, and media.
            </p>
          )}
        </motion.div>

        {!authenticated ? (
          /* ─── Login form ─────────────────────────────────── */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="max-w-md mx-auto"
          >
            <div className="glass rounded-2xl p-8 border border-gold/20 gold-glow">
              <div className="flex justify-center mb-8">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(201,162,39,0.2), rgba(201,162,39,0.05))', border: '2px solid rgba(201,162,39,0.4)' }}
                >
                  <Lock size={32} className="text-gold" />
                </div>
              </div>

              <h2
                className="text-2xl font-bold text-white text-center mb-2"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Admin Authentication
              </h2>
              <p className="text-white/40 text-sm text-center mb-8">
                Protected panel. Enter the admin password to continue.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="input-premium w-full pl-10 pr-12 py-4 rounded-xl text-sm"
                    autoFocus
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm text-center"
                  >
                    {error}
                  </motion.p>
                )}

                <button
                  type="submit"
                  className="btn-gold w-full text-black font-bold py-4 rounded-xl text-lg tracking-wide"
                  style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}
                >
                  Unlock Admin Panel
                </button>
              </form>

              {/* Hint */}
              <p className="text-white/20 text-xs text-center mt-6">
                Demo password: <span className="text-white/40 font-mono">scout2024</span>
              </p>
            </div>
          </motion.div>
        ) : (
          /* ─── Admin Panel ────────────────────────────────── */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Auth indicator */}
            <div className="flex items-center justify-between mb-8 px-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 8px rgba(74,222,128,0.6)' }} />
                <span className="text-green-400 text-sm font-semibold"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Admin Access Granted
                </span>
              </div>
              <button
                onClick={() => setAuthenticated(false)}
                className="text-white/30 hover:text-white text-xs transition-colors"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Sign Out
              </button>
            </div>

            <AdminPanel
              players={players}
              highlights={highlights}
              onAddPlayer={addPlayer}
              onAddHighlight={addHighlight}
              onDeletePlayer={deletePlayer}
              onDeleteHighlight={deleteHighlight}
            />
          </motion.div>
        )}
      </div>
    </main>
  );
}
