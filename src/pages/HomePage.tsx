import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import PlayerCard from '../components/PlayerCard';
import SportTimeline from '../components/SportTimeline';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Player } from '../types';
import { SPORTS } from '../types';
import { motion } from 'framer-motion';
import { Users, Film, ArrowRight, Star, Trophy, Zap } from 'lucide-react';

export default function HomePage() {
  const [players] = useLocalStorage<Player[]>('scoutelite_players', []);

  const featuredPlayers = players.slice(0, 3);
  const multiSportPlayers = players.filter(p => p.sports.length > 1);

  return (
    <main>
      <Hero />

      {/* ─── Featured Athletes ────────────────────────────────── */}
      <section className="py-24 px-4" style={{ background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 50%, #0a0a0f 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 glass-gold rounded-full px-5 py-2 mb-6">
              <Star size={14} className="text-gold" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Elite Prospects
              </span>
            </div>
            <h2
              className="text-5xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
            >
              FEATURED <span className="text-gradient-gold">ATHLETES</span>
            </h2>
            <div className="section-divider mb-4" />
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Hover over a card to reveal full stats and bio. These multi-sport athletes are ready for the next level.
            </p>
          </motion.div>

          {featuredPlayers.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {featuredPlayers.map((player, idx) => (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15, duration: 0.5 }}
                  >
                    <PlayerCard player={player} />
                  </motion.div>
                ))}
              </div>
              {players.length > 3 && (
                <div className="text-center">
                  <Link
                    to="/players"
                    className="inline-flex items-center gap-2 glass-gold text-gold font-bold px-8 py-4 rounded-xl hover:gold-glow-strong transition-all"
                    style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.08em', border: '1px solid rgba(201,162,39,0.4)' }}
                  >
                    View All {players.length} Athletes
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <Users size={48} className="text-white/20 mx-auto mb-4" />
              <p className="text-white/40">No athletes yet. <Link to="/admin" className="text-gold hover:underline">Add your first player</Link>.</p>
            </div>
          )}
        </div>
      </section>

      {/* ─── Sports Supported ─────────────────────────────────── */}
      <section className="py-20 px-4" style={{ background: '#0a0a0f' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-3"
              style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
            >
              12 SPORTS. <span className="text-gradient-electric">ONE PLATFORM.</span>
            </h2>
            <div className="section-divider" />
          </motion.div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {SPORTS.map((sport, idx) => (
              <motion.div
                key={sport.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col items-center gap-3 p-4 rounded-2xl card-hover cursor-default group"
                style={{
                  background: `linear-gradient(135deg, ${sport.color}10, rgba(10,10,15,0.8))`,
                  border: `1px solid ${sport.color}22`,
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = sport.color + '88';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${sport.color}33`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = sport.color + '22';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                <div className="text-3xl">{sport.emoji}</div>
                <span
                  className="text-xs font-semibold text-center leading-tight"
                  style={{ color: sport.color, fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
                >
                  {sport.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Multi-Sport Timeline ─────────────────────────────── */}
      {multiSportPlayers.length > 0 && (
        <section className="py-24 px-4" style={{ background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 100%)' }}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6"
                style={{ border: '1px solid rgba(0,212,255,0.3)' }}>
                <Trophy size={14} className="text-electric" />
                <span className="text-electric text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Multi-Sport Journey
                </span>
              </div>
              <h2
                className="text-5xl md:text-6xl font-bold text-white mb-4"
                style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.05em' }}
              >
                SPORTS <span className="text-gradient-electric">TIMELINES</span>
              </h2>
              <div className="section-divider" />
            </motion.div>

            <div className="space-y-16">
              {multiSportPlayers.slice(0, 2).map((player, idx) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass rounded-2xl p-6 md:p-8 border border-white/10"
                >
                  <SportTimeline player={player} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Stats / CTA strip ───────────────────────────────── */}
      <section className="py-20 px-4" style={{ background: 'linear-gradient(135deg, rgba(201,162,39,0.06) 0%, rgba(0,212,255,0.04) 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Users,
                title: 'Upload Players',
                desc: 'Create premium player profiles with photos, stats, and full team history in seconds.',
                link: '/admin',
                label: 'Upload Now',
                color: '#c9a227',
              },
              {
                icon: Film,
                title: 'Share Highlights',
                desc: 'Link YouTube and Vimeo highlight reels or upload photos directly to your scouting gallery.',
                link: '/highlights',
                label: 'View Gallery',
                color: '#00d4ff',
              },
              {
                icon: Zap,
                title: '360° Player Cards',
                desc: 'Our signature spinning cards showcase every athlete from all angles — stats on the flip side.',
                link: '/players',
                label: 'See Athletes',
                color: '#4ade80',
              },
            ].map(({ icon: Icon, title, desc, link, label, color }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 border border-white/10 card-hover"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: color + '15', border: `1px solid ${color}33` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  {title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{desc}</p>
                <Link
                  to={link}
                  className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide"
                  style={{ color, fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {label} <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Big CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              <span className="text-white">READY TO </span>
              <span className="text-gradient-gold">GET SCOUTED?</span>
            </h2>
            <p className="text-white/50 mb-8 max-w-xl mx-auto">
              Create your player profile today and get discovered by college coaches and professional scouts worldwide.
            </p>
            <Link
              to="/admin"
              className="btn-gold inline-flex items-center gap-3 text-black font-bold px-10 py-5 rounded-xl text-xl tracking-wide"
              style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}
            >
              <Zap size={22} />
              Create Your Profile
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── Footer ────────────────────────────────────────────── */}
      <footer className="py-12 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Zap size={20} className="text-gold" />
            <span className="text-gradient-gold font-bold text-xl" style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.1em' }}>
              SCOUT<span className="text-white">ELITE</span>
            </span>
          </div>
          <p className="text-white/20 text-sm text-center">
            © 2024 ScoutElite. Discover the Next Generation of Champions.
          </p>
          <div className="flex gap-6">
            {[{ to: '/players', label: 'Athletes' }, { to: '/highlights', label: 'Highlights' }, { to: '/admin', label: 'Admin' }].map(({ to, label }) => (
              <Link key={to} to={to} className="text-white/30 hover:text-gold text-sm transition-colors"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
