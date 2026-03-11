import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Heart, Compass, Zap } from 'lucide-react';
import { SPREAD_DEFINITIONS, SPREAD_CATEGORIES } from '@/data/spreads';
import { useReading } from '@/context/ReadingContext';

const categoryIcons = {
  quick: Zap,
  'three-card': Sparkles,
  relationship: Heart,
  major: Compass,
  energy: Sparkles
};

export default function SpreadSelectorPage() {
  const navigate = useNavigate();
  const { drawCards } = useReading();

  const handleSelectSpread = (spreadId) => {
    drawCards(spreadId);
    navigate('/reading');
  };

  return (
    <div 
      className="min-h-screen pb-safe"
      style={{ background: 'var(--bg-main)' }}
      data-testid="spread-selector-page"
    >
      {/* Header */}
      <header 
        className="sticky top-0 z-20 flex items-center gap-4 p-4 border-b"
        style={{ 
          background: 'var(--bg-main)', 
          borderColor: 'var(--border-color)' 
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-[var(--bg-card)] transition-colors"
          data-testid="back-button"
        >
          <ArrowLeft size={20} style={{ color: 'var(--text-main)' }} />
        </button>
        <div>
          <h1 
            className="font-syne text-xl font-bold"
            style={{ color: 'var(--text-main)' }}
          >
            Choose Your Spread
          </h1>
          <p 
            className="text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            Select a layout for your reading
          </p>
        </div>
      </header>

      {/* Spread categories */}
      <div className="p-4 space-y-8">
        {SPREAD_CATEGORIES.map((category, catIndex) => {
          const Icon = categoryIcons[category.id] || Sparkles;
          
          return (
            <section 
              key={category.id}
              className={`animate-slideUp stagger-${catIndex + 1}`}
              style={{ opacity: 0, animationFillMode: 'forwards' }}
            >
              {/* Category header */}
              <div className="flex items-center gap-2 mb-3">
                <Icon size={18} style={{ color: 'var(--accent-primary)' }} />
                <h2 
                  className="font-syne text-lg font-bold"
                  style={{ color: 'var(--text-main)' }}
                >
                  {category.name}
                </h2>
              </div>
              <p 
                className="text-sm mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                {category.description}
              </p>

              {/* Spread cards */}
              <div className="space-y-3">
                {category.spreads.map(spreadId => {
                  const spread = SPREAD_DEFINITIONS[spreadId];
                  if (!spread) return null;

                  return (
                    <button
                      key={spreadId}
                      onClick={() => handleSelectSpread(spreadId)}
                      className="w-full p-4 rounded-xl text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                      style={{ 
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-color)'
                      }}
                      data-testid={`spread-${spreadId}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 
                          className="font-syne font-bold"
                          style={{ color: 'var(--text-main)' }}
                        >
                          {spread.name}
                        </h3>
                        <span 
                          className="text-xs px-2 py-1 rounded-full"
                          style={{ 
                            background: 'var(--accent-glow)',
                            color: 'var(--accent-primary)'
                          }}
                        >
                          {spread.cardCount} cards
                        </span>
                      </div>
                      <p 
                        className="text-sm"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {spread.description}
                      </p>
                      
                      {/* Position preview */}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {spread.positions.slice(0, 5).map((pos, i) => (
                          <span 
                            key={pos.id}
                            className="text-xs px-2 py-0.5 rounded"
                            style={{ 
                              background: 'var(--bg-main)',
                              color: 'var(--text-muted)'
                            }}
                          >
                            {pos.name}
                          </span>
                        ))}
                        {spread.positions.length > 5 && (
                          <span 
                            className="text-xs px-2 py-0.5"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            +{spread.positions.length - 5} more
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
