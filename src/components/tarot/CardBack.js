// SVG Card Back designs - 4 variants
export const CardBack = ({ variant = 'mystical', className = '' }) => {
  const variants = {
    mystical: <MysticalBack />,
    celestial: <CelestialBack />,
    ornate: <OrnateBack />,
    minimal: <MinimalBack />
  };

  return (
    <div className={`w-full h-full ${className}`}>
      {variants[variant] || variants.mystical}
    </div>
  );
};

// Mystical - Sacred geometry with eye
const MysticalBack = () => (
  <svg viewBox="0 0 100 150" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
    <rect width="100" height="150" fill="var(--card-back-base)" />
    
    {/* Border pattern */}
    <rect x="4" y="4" width="92" height="142" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.5" />
    <rect x="8" y="8" width="84" height="134" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.3" />
    
    {/* Central sacred geometry */}
    <g transform="translate(50, 75)">
      {/* Outer circle */}
      <circle r="35" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.5" opacity="0.6" />
      <circle r="30" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.3" opacity="0.4" />
      
      {/* Hexagram */}
      <polygon 
        points="0,-25 21.65,12.5 -21.65,12.5" 
        fill="none" 
        stroke="var(--card-back-lines)" 
        strokeWidth="0.5"
        opacity="0.7"
      />
      <polygon 
        points="0,25 21.65,-12.5 -21.65,-12.5" 
        fill="none" 
        stroke="var(--card-back-lines)" 
        strokeWidth="0.5"
        opacity="0.7"
      />
      
      {/* Central eye */}
      <ellipse cx="0" cy="0" rx="12" ry="8" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.8" />
      <circle cx="0" cy="0" r="4" fill="var(--card-back-lines)" opacity="0.8" />
      <circle cx="0" cy="0" r="1.5" fill="var(--card-back-base)" />
      
      {/* Rays */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(angle => (
        <line
          key={angle}
          x1={Math.cos(angle * Math.PI / 180) * 15}
          y1={Math.sin(angle * Math.PI / 180) * 10}
          x2={Math.cos(angle * Math.PI / 180) * 25}
          y2={Math.sin(angle * Math.PI / 180) * 17}
          stroke="var(--card-back-lines)"
          strokeWidth="0.3"
          opacity="0.5"
        />
      ))}
    </g>
    
    {/* Corner decorations */}
    <g opacity="0.6">
      <circle cx="15" cy="15" r="5" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.4" />
      <circle cx="85" cy="15" r="5" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.4" />
      <circle cx="15" cy="135" r="5" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.4" />
      <circle cx="85" cy="135" r="5" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.4" />
    </g>
  </svg>
);

// Celestial - Stars and moon
const CelestialBack = () => (
  <svg viewBox="0 0 100 150" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
    <rect width="100" height="150" fill="var(--card-back-base)" />
    
    {/* Stars scattered */}
    {[
      { x: 20, y: 25, s: 2 }, { x: 75, y: 20, s: 1.5 }, { x: 15, y: 50, s: 1 },
      { x: 85, y: 45, s: 2 }, { x: 30, y: 70, s: 1.5 }, { x: 70, y: 80, s: 1 },
      { x: 25, y: 100, s: 2 }, { x: 80, y: 110, s: 1.5 }, { x: 15, y: 125, s: 1 },
      { x: 85, y: 130, s: 1.5 }, { x: 50, y: 20, s: 1 }, { x: 50, y: 130, s: 1 }
    ].map((star, i) => (
      <g key={i} transform={`translate(${star.x}, ${star.y})`}>
        <line x1={-star.s} y1="0" x2={star.s} y2="0" stroke="var(--card-back-lines)" strokeWidth="0.5" />
        <line x1="0" y1={-star.s} x2="0" y2={star.s} stroke="var(--card-back-lines)" strokeWidth="0.5" />
        <line x1={-star.s * 0.7} y1={-star.s * 0.7} x2={star.s * 0.7} y2={star.s * 0.7} stroke="var(--card-back-lines)" strokeWidth="0.3" />
        <line x1={-star.s * 0.7} y1={star.s * 0.7} x2={star.s * 0.7} y2={-star.s * 0.7} stroke="var(--card-back-lines)" strokeWidth="0.3" />
      </g>
    ))}
    
    {/* Central moon */}
    <g transform="translate(50, 75)">
      <circle r="20" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.8" />
      <circle cx="-6" cy="0" r="15" fill="var(--card-back-base)" />
      
      {/* Orbit rings */}
      <ellipse rx="30" ry="10" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.3" opacity="0.5" transform="rotate(-20)" />
      <ellipse rx="35" ry="8" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.3" opacity="0.3" transform="rotate(15)" />
    </g>
    
    {/* Border */}
    <rect x="5" y="5" width="90" height="140" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.5" rx="3" />
  </svg>
);

// Ornate - Decorative Victorian style
const OrnateBack = () => (
  <svg viewBox="0 0 100 150" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
    <rect width="100" height="150" fill="var(--card-back-base)" />
    
    {/* Decorative border */}
    <rect x="5" y="5" width="90" height="140" fill="none" stroke="var(--card-back-lines)" strokeWidth="1" />
    <rect x="10" y="10" width="80" height="130" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.5" />
    
    {/* Corner flourishes */}
    {[
      { x: 10, y: 10, r: 0 },
      { x: 90, y: 10, r: 90 },
      { x: 90, y: 140, r: 180 },
      { x: 10, y: 140, r: 270 }
    ].map((corner, i) => (
      <g key={i} transform={`translate(${corner.x}, ${corner.y}) rotate(${corner.r})`}>
        <path
          d="M0,0 Q8,0 10,5 Q12,10 8,12 Q4,14 0,10"
          fill="none"
          stroke="var(--card-back-lines)"
          strokeWidth="0.5"
        />
        <circle cx="5" cy="5" r="1.5" fill="var(--card-back-lines)" />
      </g>
    ))}
    
    {/* Central medallion */}
    <g transform="translate(50, 75)">
      {/* Outer decorative circle */}
      <circle r="28" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.8" />
      <circle r="25" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.3" />
      <circle r="22" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.8" />
      
      {/* Scallop pattern */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M0,-18 Q5,-15 5,-10 Q5,-5 0,-5"
            fill="none"
            stroke="var(--card-back-lines)"
            strokeWidth="0.5"
          />
        </g>
      ))}
      
      {/* Inner cross */}
      <line x1="-10" y1="0" x2="10" y2="0" stroke="var(--card-back-lines)" strokeWidth="0.8" />
      <line x1="0" y1="-10" x2="0" y2="10" stroke="var(--card-back-lines)" strokeWidth="0.8" />
      <circle r="3" fill="var(--card-back-lines)" opacity="0.8" />
    </g>
    
    {/* Top and bottom ornaments */}
    <g transform="translate(50, 30)">
      <path d="M-15,0 Q0,-8 15,0 Q0,8 -15,0" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.5" />
    </g>
    <g transform="translate(50, 120)">
      <path d="M-15,0 Q0,-8 15,0 Q0,8 -15,0" fill="none" stroke="var(--card-back-lines)" strokeWidth="0.5" />
    </g>
  </svg>
);

// Minimal - Clean geometric
const MinimalBack = () => (
  <svg viewBox="0 0 100 150" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
    <rect width="100" height="150" fill="var(--card-back-base)" />
    
    {/* Simple border */}
    <rect x="8" y="8" width="84" height="134" fill="none" stroke="var(--card-back-lines)" strokeWidth="1" />
    
    {/* Central cross */}
    <g transform="translate(50, 75)">
      <line x1="-20" y1="0" x2="20" y2="0" stroke="var(--card-back-lines)" strokeWidth="1" />
      <line x1="0" y1="-25" x2="0" y2="25" stroke="var(--card-back-lines)" strokeWidth="1" />
      
      {/* Corner dots */}
      <circle cx="-15" cy="-20" r="2" fill="var(--card-back-lines)" />
      <circle cx="15" cy="-20" r="2" fill="var(--card-back-lines)" />
      <circle cx="-15" cy="20" r="2" fill="var(--card-back-lines)" />
      <circle cx="15" cy="20" r="2" fill="var(--card-back-lines)" />
    </g>
  </svg>
);

export default CardBack;
