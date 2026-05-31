import { useState } from 'react';
import type { Highlight } from '../types';
import { getSportConfig } from '../types';
import { Play, ExternalLink, Youtube } from 'lucide-react';

interface VideoEmbedProps {
  highlight: Highlight;
}

function parseYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

function parseVimeoId(url: string): string | null {
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : null;
}

function getThumbnailUrl(highlight: Highlight): string | null {
  if (highlight.type === 'youtube') {
    const id = parseYouTubeId(highlight.url);
    if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  }
  if (highlight.type === 'vimeo') {
    // Vimeo thumbnails require API call, use placeholder
    return null;
  }
  return null;
}

function getEmbedUrl(highlight: Highlight): string | null {
  if (highlight.type === 'youtube') {
    const id = parseYouTubeId(highlight.url);
    if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  }
  if (highlight.type === 'vimeo') {
    const id = parseVimeoId(highlight.url);
    if (id) return `https://player.vimeo.com/video/${id}?autoplay=1`;
  }
  return null;
}

export default function VideoEmbed({ highlight }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const thumbnail = getThumbnailUrl(highlight);
  const embedUrl = getEmbedUrl(highlight);
  const sportConfig = highlight.sport ? getSportConfig(highlight.sport) : null;

  return (
    <div className="masonry-item">
      <div
        className="rounded-xl overflow-hidden glass border border-white/10 card-hover group"
        style={{ transition: 'border-color 0.3s', borderColor: playing ? 'rgba(201,162,39,0.4)' : undefined }}
      >
        {/* Video area */}
        <div className="relative bg-black" style={{ aspectRatio: '16/9' }}>
          {playing && embedUrl ? (
            <div className="video-container">
              <iframe
                src={embedUrl}
                title={highlight.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          ) : (
            <>
              {/* Thumbnail */}
              {thumbnail ? (
                <img
                  src={thumbnail}
                  alt={highlight.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{ position: 'absolute', inset: 0 }}
                />
              ) : (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background: sportConfig
                      ? `linear-gradient(135deg, ${sportConfig.color}22, #0a0a0f)`
                      : 'linear-gradient(135deg, #1a1a2e, #0a0a0f)',
                  }}
                >
                  <Youtube size={48} className="text-white/20" />
                </div>
              )}

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />

              {/* Play button */}
              <button
                onClick={() => setPlaying(true)}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center gold-glow transition-all group-hover:gold-glow-strong group-hover:scale-110"
                  style={{ background: 'rgba(201,162,39,0.9)', backdropFilter: 'blur(8px)' }}
                >
                  <Play size={22} fill="black" className="text-black ml-1" />
                </div>
              </button>

              {/* Platform badge */}
              <div className="absolute top-3 right-3">
                <div
                  className="rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wide flex items-center gap-1"
                  style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
                >
                  {highlight.type === 'youtube' ? (
                    <><Youtube size={10} className="text-red-500" /><span className="text-red-400">YouTube</span></>
                  ) : (
                    <span className="text-blue-400">Vimeo</span>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h4
                className="text-white font-semibold text-sm leading-tight mb-1 truncate"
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
            <a
              href={highlight.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-gold transition-colors flex-shrink-0 mt-0.5"
              onClick={e => e.stopPropagation()}
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
