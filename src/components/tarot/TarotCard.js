import { useState, useEffect } from 'react';
import { CardBack } from './CardBack';
import { CardFace } from './CardFace';
import { useTheme } from '@/context/ThemeContext';
import { TAROT_CARDS } from '@/data/tarotCards';

// Main Tarot Card component with flip animation
export const TarotCard = ({ 
  cardId, 
  orientation = 'upright',
  position = null,
  isRevealed = false,
  onReveal = null,
  showPosition = true,
  size = 'normal',
  className = ''
}) => {
  const { settings } = useTheme();
  const [isFlipped, setIsFlipped] = useState(isRevealed);
  const card = TAROT_CARDS[cardId];

  // Sync with external isRevealed prop
  useEffect(() => {
    if (isRevealed && !isFlipped) {
      setIsFlipped(true);
    }
  }, [isRevealed]);

  const handleClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      onReveal?.();
    }
  };

  const sizeClasses = {
    small: 'w-20 h-30',
    normal: 'w-28 h-42',
    large: 'w-36 h-54'
  };

  const aspectRatio = '2/3';

  return (
    <div 
      className={`flex flex-col items-center gap-2 ${className}`}
      data-testid={`tarot-card-${cardId}`}
    >
      {/* Position label */}
      {position && showPosition && (
        <span 
          className="text-xs font-medium px-2 py-1 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)]"
          style={{ color: 'var(--text-muted)' }}
        >
          {position.name}
        </span>
      )}

      {/* Card container with flip */}
      <div 
        className={`card-container cursor-pointer ${sizeClasses[size]} ${isFlipped ? 'card-flipped' : ''}`}
        style={{ aspectRatio }}
        onClick={handleClick}
        data-testid={`card-flip-${cardId}`}
      >
        <div className="card-inner">
          {/* Back of card */}
          <div 
            className="card-back rounded-xl shadow-lg overflow-hidden"
            style={{ 
              boxShadow: isFlipped ? 'none' : '0 4px 20px var(--accent-glow)'
            }}
          >
            <CardBack variant={settings.cardBack} />
          </div>

          {/* Front of card */}
          <div 
            className="card-front rounded-xl shadow-lg overflow-hidden"
            style={{ 
              boxShadow: isFlipped ? '0 4px 20px var(--accent-glow)' : 'none'
            }}
          >
            <CardFace cardId={cardId} orientation={orientation} />
          </div>
        </div>
      </div>

      {/* Orientation indicator */}
      {isFlipped && orientation === 'reversed' && (
        <span 
          className="text-xs px-2 py-0.5 rounded bg-[var(--accent-primary)] text-[var(--bg-main)] font-medium animate-fadeIn"
        >
          Reversed
        </span>
      )}
    </div>
  );
};

// Card for selection/display (always face up, no flip)
export const TarotCardDisplay = ({ 
  cardId, 
  orientation = 'upright',
  size = 'small',
  selected = false,
  onClick = null,
  className = ''
}) => {
  const sizeClasses = {
    tiny: 'w-14 h-21',
    small: 'w-20 h-30',
    normal: 'w-28 h-42',
    large: 'w-36 h-54'
  };

  return (
    <div 
      className={`rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 ${sizeClasses[size]} ${selected ? 'ring-2 ring-[var(--accent-primary)] scale-105' : ''} ${className}`}
      style={{ 
        aspectRatio: '2/3',
        boxShadow: selected ? '0 4px 20px var(--accent-glow)' : '0 2px 10px rgba(0,0,0,0.2)'
      }}
      onClick={onClick}
      data-testid={`card-display-${cardId}`}
    >
      <CardFace cardId={cardId} orientation={orientation} />
    </div>
  );
};

// Card back only (for deck/shuffle display)
export const TarotCardBack = ({ 
  variant = 'mystical',
  size = 'normal',
  className = '',
  style = {}
}) => {
  const sizeClasses = {
    tiny: 'w-14 h-21',
    small: 'w-20 h-30',
    normal: 'w-28 h-42',
    large: 'w-36 h-54'
  };

  return (
    <div 
      className={`rounded-xl overflow-hidden ${sizeClasses[size]} ${className}`}
      style={{ 
        aspectRatio: '2/3',
        boxShadow: '0 4px 20px var(--accent-glow)',
        ...style
      }}
    >
      <CardBack variant={variant} />
    </div>
  );
};

export default TarotCard;
