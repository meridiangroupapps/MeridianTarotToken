import { TAROT_CARDS, SUIT_SYMBOLS, ELEMENT_COLORS } from '@/data/tarotCards';

// Card face component - displays card name and symbol
export const CardFace = ({ cardId, orientation = 'upright', className = '' }) => {
  const card = TAROT_CARDS[cardId];
  if (!card) return null;

  const isReversed = orientation === 'reversed';
  const keywords = isReversed ? card.keywords.reversed : card.keywords.upright;
  const suitSymbol = card.suit ? SUIT_SYMBOLS[card.suit] : null;
  const elementColor = ELEMENT_COLORS[card.element] || 'var(--accent-primary)';

  return (
    <div 
      className={`w-full h-full flex flex-col bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl overflow-hidden ${className}`}
      style={{ transform: isReversed ? 'rotate(180deg)' : 'none' }}
    >
      {/* Top section */}
      <div className="flex justify-between items-start p-3">
        <span 
          className="text-sm font-bold"
          style={{ color: elementColor }}
        >
          {card.numeral}
        </span>
        {suitSymbol && (
          <span className="text-lg" style={{ color: elementColor }}>
            {suitSymbol}
          </span>
        )}
      </div>

      {/* Center symbol area */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center">
          {card.type === 'major' ? (
            <MajorArcanaSymbol cardId={cardId} />
          ) : (
            <MinorArcanaSymbol suit={card.suit} numeral={card.numeral} />
          )}
        </div>
      </div>

      {/* Card name */}
      <div className="p-3 text-center border-t border-[var(--border-color)]">
        <h3 
          className="font-syne text-sm font-bold leading-tight"
          style={{ color: 'var(--text-main)' }}
        >
          {card.name}
        </h3>
        <p 
          className="text-xs mt-1 opacity-80"
          style={{ color: 'var(--text-muted)' }}
        >
          {keywords[0]}
        </p>
      </div>

      {/* Bottom section - mirrored */}
      <div className="flex justify-between items-end p-3" style={{ transform: 'rotate(180deg)' }}>
        <span 
          className="text-sm font-bold"
          style={{ color: elementColor }}
        >
          {card.numeral}
        </span>
        {suitSymbol && (
          <span className="text-lg" style={{ color: elementColor }}>
            {suitSymbol}
          </span>
        )}
      </div>
    </div>
  );
};

// SVG symbols for Major Arcana
const MajorArcanaSymbol = ({ cardId }) => {
  const symbols = {
    'the-fool': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="20" r="10" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M30 30 L20 55 L40 55 Z" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="20" r="3" fill="var(--accent-primary)" />
      </svg>
    ),
    'the-magician': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M30 5 L30 55" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M20 15 Q30 25 40 15" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="35" r="12" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'the-high-priestess': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="15" r="8" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="22" cy="15" r="5" fill="var(--bg-card)" />
        <path d="M25 25 L25 55 L35 55 L35 25" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'the-empress': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M30 5 L15 35 L30 25 L45 35 Z" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="45" r="10" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'the-emperor': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <rect x="15" y="10" width="30" height="40" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M20 5 L30 15 L40 5" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <line x1="30" y1="25" x2="30" y2="40" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'the-hierophant': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M30 5 L30 20" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M20 20 L40 20" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M30 20 L30 45" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="35" r="8" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'the-lovers': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M20 35 Q20 20 30 20 Q40 20 40 35 L30 50 Z" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="25" cy="15" r="5" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <circle cx="35" cy="15" r="5" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
      </svg>
    ),
    'the-chariot': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <rect x="15" y="15" width="30" height="25" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="20" cy="50" r="6" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="40" cy="50" r="6" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M25 5 L30 15 L35 5" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'strength': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M15 40 Q30 55 45 40 Q45 25 30 20 Q15 25 15 40" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M30 5 L35 15 L30 12 L25 15 Z" fill="var(--accent-primary)" />
      </svg>
    ),
    'the-hermit': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="15" r="8" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M25 23 L25 55" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M35 23 L35 50 L45 55" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="15" r="3" fill="var(--accent-primary)" />
      </svg>
    ),
    'wheel-of-fortune': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="30" r="20" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="30" r="12" fill="none" stroke="var(--accent-primary)" strokeWidth="1" />
        <line x1="30" y1="10" x2="30" y2="50" stroke="var(--accent-primary)" strokeWidth="1" />
        <line x1="10" y1="30" x2="50" y2="30" stroke="var(--accent-primary)" strokeWidth="1" />
      </svg>
    ),
    'justice': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <line x1="30" y1="10" x2="30" y2="50" stroke="var(--accent-primary)" strokeWidth="2" />
        <line x1="15" y1="20" x2="45" y2="20" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M15 20 L10 35 L20 35 Z" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <path d="M45 20 L40 35 L50 35 Z" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
      </svg>
    ),
    'the-hanged-man': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <line x1="15" y1="10" x2="45" y2="10" stroke="var(--accent-primary)" strokeWidth="2" />
        <line x1="30" y1="10" x2="30" y2="25" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="35" r="8" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M24 43 L20 55" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M36 43 L40 55" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'death': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="18" r="10" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <ellipse cx="26" cy="16" rx="2" ry="3" fill="var(--accent-primary)" />
        <ellipse cx="34" cy="16" rx="2" ry="3" fill="var(--accent-primary)" />
        <path d="M25 30 L20 55 L40 55 L35 30" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'temperance': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M20 15 L20 35 L30 45 L40 35 L40 15" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M25 25 Q30 30 35 25" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <circle cx="30" cy="52" r="5" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
      </svg>
    ),
    'the-devil': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M20 25 L30 10 L40 25" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="30" cy="35" r="12" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M15 5 L20 15" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M45 5 L40 15" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M30 47 L30 55" stroke="var(--accent-primary)" strokeWidth="2" />
      </svg>
    ),
    'the-tower': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M20 55 L20 20 L30 10 L40 20 L40 55" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M25 10 L35 10" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M10 15 L20 25" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <path d="M50 15 L40 25" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <rect x="27" y="35" width="6" height="10" fill="none" stroke="var(--accent-primary)" strokeWidth="1" />
      </svg>
    ),
    'the-star': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <polygon points="30,5 33,20 48,20 36,30 40,45 30,35 20,45 24,30 12,20 27,20" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <circle cx="30" cy="25" r="3" fill="var(--accent-primary)" />
      </svg>
    ),
    'the-moon': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="25" r="15" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <circle cx="24" cy="25" r="12" fill="var(--bg-card)" />
        <path d="M15 50 Q30 40 45 50" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
      </svg>
    ),
    'the-sun': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="30" r="12" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
          <line
            key={angle}
            x1={30 + Math.cos(angle * Math.PI / 180) * 15}
            y1={30 + Math.sin(angle * Math.PI / 180) * 15}
            x2={30 + Math.cos(angle * Math.PI / 180) * 22}
            y2={30 + Math.sin(angle * Math.PI / 180) * 22}
            stroke="var(--accent-primary)"
            strokeWidth="2"
          />
        ))}
      </svg>
    ),
    'judgement': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <path d="M30 5 L35 20 L30 15 L25 20 Z" fill="var(--accent-primary)" />
        <path d="M30 20 L30 35" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M20 35 L20 50 L40 50 L40 35" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <path d="M25 45 L25 55" stroke="var(--accent-primary)" strokeWidth="1.5" />
        <path d="M35 45 L35 55" stroke="var(--accent-primary)" strokeWidth="1.5" />
      </svg>
    ),
    'the-world': (
      <svg viewBox="0 0 60 60" className="w-16 h-16">
        <circle cx="30" cy="30" r="20" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
        <ellipse cx="30" cy="30" rx="12" ry="20" fill="none" stroke="var(--accent-primary)" strokeWidth="1" />
        <line x1="10" y1="30" x2="50" y2="30" stroke="var(--accent-primary)" strokeWidth="1" />
      </svg>
    )
  };

  return symbols[cardId] || (
    <svg viewBox="0 0 60 60" className="w-16 h-16">
      <circle cx="30" cy="30" r="20" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
      <circle cx="30" cy="30" r="5" fill="var(--accent-primary)" />
    </svg>
  );
};

// SVG patterns for Minor Arcana based on suit and number
const MinorArcanaSymbol = ({ suit, numeral }) => {
  const suitPaths = {
    wands: 'M28 10 L28 50 M32 10 L32 50 M25 15 L35 15 M25 45 L35 45',
    cups: 'M20 25 Q20 10 30 10 Q40 10 40 25 L40 40 Q40 50 30 50 Q20 50 20 40 Z',
    swords: 'M30 5 L30 55 M20 15 L40 15 M25 12 L35 12',
    pentacles: 'M30 10 L35 25 L50 25 L38 35 L42 50 L30 42 L18 50 L22 35 L10 25 L25 25 Z'
  };

  return (
    <svg viewBox="0 0 60 60" className="w-14 h-14">
      <path 
        d={suitPaths[suit] || suitPaths.wands} 
        fill="none" 
        stroke="var(--accent-primary)" 
        strokeWidth="2"
      />
      <text 
        x="30" 
        y="35" 
        textAnchor="middle" 
        fill="var(--accent-primary)" 
        fontSize="16"
        fontWeight="bold"
        fontFamily="Syne"
      >
        {numeral}
      </text>
    </svg>
  );
};

export default CardFace;
