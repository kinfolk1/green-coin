import type { Sport } from '../types';
import { getSportConfig } from '../types';

interface SportBadgeProps {
  sport: Sport;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export default function SportBadge({ sport, size = 'md', showLabel = true }: SportBadgeProps) {
  const config = getSportConfig(sport);

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-3 py-1 gap-1.5',
    lg: 'text-sm px-4 py-1.5 gap-2',
  };

  return (
    <span
      className={`sport-badge ${sizeClasses[size]}`}
      style={{
        color: config.color,
        backgroundColor: config.bgColor,
        borderColor: config.color + '44',
      }}
    >
      <span>{config.emoji}</span>
      {showLabel && <span style={{ fontFamily: 'Rajdhani, sans-serif' }}>{config.label}</span>}
    </span>
  );
}
