import { useState } from 'react';
import type { Highlight, Sport } from '../types';
import { SPORTS, getSportConfig } from '../types';
import VideoEmbed from './VideoEmbed';
import { Image, Film, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HighlightsGalleryProps {
  highlights: Highlight[];
  players?: Array<{ id: string; name: string }>;
}

export default function HighlightsGallery({ highlights, players = [] }: HighlightsGalleryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState<Sport | 'all'>('all');
  const [selectedPlayer, setSelectedPlayer] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'video' | 'image'>('all');

  const filtered = highlights.filter(h => {
    const matchesSearch = h.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (h.playerName?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    const matchesSport = selectedSport === 'all' || h.sport === selectedSport;
    const matchesPlayer = selectedPlayer === 'all' || h.playerId === selectedPlayer;
    const matchesType = typeFilter === 'all' ||
      (typeFilter === 'video' && (h.type === 'youtube' || h.type === 'vimeo')) ||
      (typeFilter === 'image' && h.type === 'image');
    return matchesSearch && matchesSport && matchesPlayer && matchesType;
  });

  // Get sports that actually appear in highlights
  const activeSports = SPORTS.filter(s => highlights.some(h => h.sport === s.id));

  return (
    <div>
      {/* ─── Filters ──────────────────────────────────── */}
      <div className="flex flex-col gap-4 mb-8">
        {/* Search + type toggle */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search highlights..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="input-premium w-full pl-10 pr-10 py-3 rounded-xl text-sm"
            />
            {searchQuery && (
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                onClick={() => setSearchQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Type filter */}
          <div className="flex gap-2">
            {[
              { val: 'all', label: 'All', icon: null },
              { val: 'video', label: 'Videos', icon: Film },
              { val: 'image', label: 'Images', icon: Image },
            ].map(({ val, label, icon: Icon }) => (
              <button
                key={val}
                onClick={() => setTypeFilter(val as 'all' | 'video' | 'image')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wide transition-all ${
                  typeFilter === val
                    ? 'btn-gold text-black'
                    : 'glass text-white/60 hover:text-white border border-white/10'
                }`}
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                {Icon && <Icon size={14} />}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Sport filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedSport('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all ${
              selectedSport === 'all'
                ? 'btn-gold text-black'
                : 'glass text-white/60 hover:text-white border border-white/10'
            }`}
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            All Sports
          </button>
          {activeSports.map(sport => (
            <button
              key={sport.id}
              onClick={() => setSelectedSport(sport.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all ${
                selectedSport === sport.id ? 'text-black font-bold' : 'glass text-white/50 hover:text-white border border-white/10'
              }`}
              style={{
                fontFamily: 'Rajdhani, sans-serif',
                backgroundColor: selectedSport === sport.id ? sport.color : undefined,
              }}
            >
              {sport.emoji} {sport.label}
            </button>
          ))}
        </div>

        {/* Player filter */}
        {players.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedPlayer('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all ${
                selectedPlayer === 'all'
                  ? 'btn-electric text-white'
                  : 'glass text-white/60 hover:text-white border border-white/10'
              }`}
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              All Athletes
            </button>
            {players.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedPlayer(p.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all ${
                  selectedPlayer === p.id
                    ? 'text-white'
                    : 'glass text-white/50 hover:text-white border border-white/10'
                }`}
                style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  background: selectedPlayer === p.id ? 'rgba(0,212,255,0.2)' : undefined,
                  borderColor: selectedPlayer === p.id ? 'rgba(0,212,255,0.4)' : undefined,
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-white/40 text-sm">
          Showing <span className="text-gold font-semibold">{filtered.length}</span> of {highlights.length} highlights
        </p>
      </div>

      {/* Masonry grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">🎬</div>
          <h3
            className="text-2xl font-bold text-white/40 mb-2"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            No Highlights Found
          </h3>
          <p className="text-white/25 text-sm">Try adjusting your search or filters</p>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="masonry-grid">
            {filtered.map((highlight, idx) => (
              <motion.div
                key={highlight.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                {highlight.type === 'image' ? (
                  <ImageHighlight highlight={highlight} />
                ) : (
                  <VideoEmbed highlight={highlight} />
                )}
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}

function ImageHighlight({ highlight }: { highlight: Highlight }) {
  const sportConfig = highlight.sport ? getSportConfig(highlight.sport) : null;

  return (
    <div className="masonry-item">
      <div className="rounded-xl overflow-hidden glass border border-white/10 card-hover group">
        <div className="relative">
          <img
            src={highlight.url}
            alt={highlight.title}
            className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
        <div className="p-4">
          <h4
            className="text-white font-semibold text-sm mb-1"
            style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '15px' }}
          >
            {highlight.title}
          </h4>
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/40">
            {highlight.playerName && (
              <span className="text-gold/80">{highlight.playerName}</span>
            )}
            {sportConfig && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                style={{ color: sportConfig.color, backgroundColor: sportConfig.bgColor, border: `1px solid ${sportConfig.color}44` }}
              >
                {sportConfig.emoji} {sportConfig.label}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
