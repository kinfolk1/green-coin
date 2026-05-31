import { useState } from 'react';
import type { Player } from '../types';
import { getSportConfig } from '../types';
import SportBadge from './SportBadge';
import { User, BarChart2, Trophy, Calendar } from 'lucide-react';

interface PlayerCardProps {
  player: Player;
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function getSportGradient(player: Player): string {
  if (player.sports.length === 0) return 'linear-gradient(135deg, #1a1a2e, #16213e)';
  const first = getSportConfig(player.sports[0]);
  const second = player.sports[1] ? getSportConfig(player.sports[1]) : null;
  if (second) {
    return `linear-gradient(135deg, ${first.color}33, ${second.color}33)`;
  }
  return `linear-gradient(135deg, ${first.color}33, #0a0a0f)`;
}

export default function PlayerCard({ player }: PlayerCardProps) {
  const [flipped, setFlipped] = useState(false);
  const primarySport = player.sports[0] ? getSportConfig(player.sports[0]) : null;

  const statEntries = Object.entries(player.stats).slice(0, 6);

  return (
    <div
      className="flip-card cursor-pointer"
      style={{ height: '380px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className="flip-card-inner"
        style={{
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* ─── FRONT ─────────────────────────────────────────── */}
        <div
          className="flip-card-front glass border border-white/10 flex flex-col"
          style={{
            background: 'linear-gradient(160deg, #12121f 0%, #0f0f1a 100%)',
          }}
        >
          {/* Sport color strip at top */}
          <div
            className="h-1 w-full"
            style={{
              background: primarySport
                ? `linear-gradient(90deg, ${primarySport.color}, ${player.sports[1] ? getSportConfig(player.sports[1]).color : primarySport.color})`
                : 'linear-gradient(90deg, #c9a227, #00d4ff)',
            }}
          />

          {/* Photo area */}
          <div
            className="relative flex-1 flex items-center justify-center overflow-hidden"
            style={{ background: getSportGradient(player) }}
          >
            {/* Decorative sport emoji background */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
              style={{ opacity: 0.06, fontSize: '120px', userSelect: 'none' }}
            >
              {primarySport?.emoji}
            </div>

            {player.photo ? (
              <div className="relative z-10 w-32 h-32 rounded-full overflow-hidden border-2 border-gold/50 gold-glow">
                <img
                  src={player.photo}
                  alt={player.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div
                className="relative z-10 w-32 h-32 rounded-full flex items-center justify-center border-2 border-gold/40 gold-glow"
                style={{ background: 'linear-gradient(135deg, rgba(201,162,39,0.15), rgba(0,212,255,0.1))' }}
              >
                <div
                  className="text-4xl font-bold text-gradient-gold"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {getInitials(player.name)}
                </div>
              </div>
            )}

            {/* Uniform-style sport overlay frame */}
            <div
              className="absolute bottom-0 left-0 right-0 h-16"
              style={{
                background: primarySport
                  ? `linear-gradient(0deg, ${primarySport.color}22 0%, transparent 100%)`
                  : 'transparent',
              }}
            />
          </div>

          {/* Bottom info */}
          <div className="p-4 border-t border-white/5">
            <h3
              className="text-xl font-bold text-white mb-1 leading-tight"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              {player.name}
            </h3>
            <div className="flex items-center gap-2 text-white/50 text-xs mb-3">
              <span>{player.position}</span>
              <span className="text-gold/40">•</span>
              <Calendar size={10} />
              <span>Age {player.age}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {player.sports.map(sport => (
                <SportBadge key={sport} sport={sport} size="sm" />
              ))}
            </div>
          </div>

          {/* Hover hint */}
          <div className="absolute bottom-2 right-2 text-white/20 text-[10px] tracking-widest uppercase"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Hover for stats
          </div>
        </div>

        {/* ─── BACK ──────────────────────────────────────────── */}
        <div
          className="flip-card-back flex flex-col"
          style={{
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(160deg, #0f1520 0%, #0a0a0f 100%)',
            border: '1px solid rgba(201,162,39,0.25)',
          }}
        >
          {/* Top gold strip */}
          <div
            className="h-1 w-full"
            style={{ background: 'linear-gradient(90deg, #c9a227, #00d4ff)' }}
          />

          <div className="p-5 flex flex-col h-full">
            {/* Player name */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <Trophy size={14} className="text-gold" />
                <span className="text-gold text-xs tracking-widest uppercase font-semibold"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Player Profile
                </span>
              </div>
              <h3
                className="text-xl font-bold text-white leading-tight"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                {player.name}
              </h3>
              <p className="text-white/40 text-xs mt-0.5">{player.position} • Age {player.age}</p>
            </div>

            {/* Bio */}
            {player.bio && (
              <p className="text-white/60 text-xs leading-relaxed mb-4 flex-shrink-0" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {player.bio}
              </p>
            )}

            {/* Stats grid */}
            {statEntries.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-1.5 mb-2">
                  <BarChart2 size={12} className="text-electric" />
                  <span className="text-electric text-[10px] tracking-widest uppercase font-semibold"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    Key Stats
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {statEntries.map(([key, val]) => (
                    <div
                      key={key}
                      className="rounded-lg p-2 text-center"
                      style={{ background: 'rgba(201,162,39,0.08)', border: '1px solid rgba(201,162,39,0.15)' }}
                    >
                      <div className="text-gold font-bold text-sm leading-tight"
                        style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                        {val}
                      </div>
                      <div className="text-white/40 text-[9px] leading-tight mt-0.5">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sports */}
            <div className="mt-auto">
              <div className="flex items-center gap-1.5 mb-2">
                <User size={12} className="text-white/40" />
                <span className="text-white/40 text-[10px] tracking-widest uppercase"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Sports
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {player.sports.map(sport => (
                  <SportBadge key={sport} sport={sport} size="sm" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
