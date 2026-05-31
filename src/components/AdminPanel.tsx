import { useState } from 'react';
import type { Player, Highlight } from '../types';
import PlayerUploadForm from './PlayerUploadForm';
import MediaUploadForm from './MediaUploadForm';
import { Users, Film, Trash2, BarChart2, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import SportBadge from './SportBadge';

interface AdminPanelProps {
  players: Player[];
  highlights: Highlight[];
  onAddPlayer: (player: Player) => void;
  onAddHighlight: (highlight: Highlight) => void;
  onDeletePlayer: (id: string) => void;
  onDeleteHighlight: (id: string) => void;
}

type Tab = 'add-player' | 'add-highlight' | 'manage';

export default function AdminPanel({
  players,
  highlights,
  onAddPlayer,
  onAddHighlight,
  onDeletePlayer,
  onDeleteHighlight,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>('add-player');

  const tabs: Array<{ id: Tab; label: string; icon: LucideIcon }> = [
    { id: 'add-player', label: 'Add Player', icon: Users },
    { id: 'add-highlight', label: 'Add Highlight', icon: Film },
    { id: 'manage', label: 'Manage', icon: BarChart2 },
  ];

  return (
    <div>
      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Athletes', value: players.length, color: '#c9a227' },
          { label: 'Highlights', value: highlights.length, color: '#00d4ff' },
          { label: 'Sports', value: [...new Set(players.flatMap(p => p.sports))].length, color: '#4ade80' },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="rounded-xl p-4 text-center"
            style={{ background: `linear-gradient(135deg, ${color}10, rgba(10,10,15,0.8))`, border: `1px solid ${color}30` }}
          >
            <div className="text-3xl font-bold mb-1" style={{ color, fontFamily: 'Rajdhani, sans-serif' }}>
              {value}
            </div>
            <div className="text-white/40 text-xs uppercase tracking-widest"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 rounded-xl mb-8" style={{ background: 'rgba(255,255,255,0.04)' }}>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide transition-all ${
              activeTab === id ? 'btn-gold text-black' : 'text-white/40 hover:text-white'
            }`}
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            <Icon size={16} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'add-player' && (
          <div className="glass rounded-2xl p-6 md:p-8 border border-white/10">
            <h2
              className="text-2xl font-bold text-gradient-gold mb-6"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Create Player Profile
            </h2>
            <PlayerUploadForm onSubmit={onAddPlayer} />
          </div>
        )}

        {activeTab === 'add-highlight' && (
          <div className="glass rounded-2xl p-6 md:p-8 border border-white/10">
            <h2
              className="text-2xl font-bold text-gradient-electric mb-6"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Upload Highlight
            </h2>
            <MediaUploadForm onSubmit={onAddHighlight} players={players} />
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="space-y-8">
            {/* Players list */}
            <div className="glass rounded-2xl p-6 border border-white/10">
              <h2
                className="text-xl font-bold text-white mb-4 flex items-center gap-2"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <Users size={18} className="text-gold" />
                Athletes ({players.length})
              </h2>
              {players.length === 0 ? (
                <p className="text-white/30 text-sm">No athletes yet. Add your first player!</p>
              ) : (
                <div className="space-y-3">
                  {players.map(player => (
                    <div
                      key={player.id}
                      className="flex items-center justify-between p-4 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      <div className="flex items-center gap-4">
                        {player.photo ? (
                          <img
                            src={player.photo}
                            alt={player.name}
                            className="w-10 h-10 rounded-full object-cover border border-gold/30"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-gold"
                            style={{ background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.3)', fontFamily: 'Rajdhani, sans-serif' }}>
                            {player.name.split(' ').map(n => n[0]).join('')}
                          </div>
                        )}
                        <div>
                          <div className="font-semibold text-white text-sm"
                            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                            {player.name}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-0.5">
                            {player.sports.map(sport => (
                              <SportBadge key={sport} sport={sport} size="sm" showLabel={false} />
                            ))}
                            <span className="text-white/30 text-xs">Age {player.age}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete ${player.name}?`)) {
                            onDeletePlayer(player.id);
                          }
                        }}
                        className="text-white/20 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Highlights list */}
            <div className="glass rounded-2xl p-6 border border-white/10">
              <h2
                className="text-xl font-bold text-white mb-4 flex items-center gap-2"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <Film size={18} className="text-electric" />
                Highlights ({highlights.length})
              </h2>
              {highlights.length === 0 ? (
                <p className="text-white/30 text-sm">No highlights yet. Upload your first video!</p>
              ) : (
                <div className="space-y-3">
                  {highlights.map(highlight => (
                    <div
                      key={highlight.id}
                      className="flex items-center justify-between p-4 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-white text-sm truncate"
                          style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                          {highlight.title}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 text-white/30 text-xs">
                          <span className={
                            highlight.type === 'youtube' ? 'text-red-400' :
                            highlight.type === 'vimeo' ? 'text-blue-400' : 'text-gold'
                          }>
                            {highlight.type.toUpperCase()}
                          </span>
                          {highlight.playerName && <span>• {highlight.playerName}</span>}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete "${highlight.title}"?`)) {
                            onDeleteHighlight(highlight.id);
                          }
                        }}
                        className="text-white/20 hover:text-red-400 transition-colors p-2 ml-4"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
