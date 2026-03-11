import { useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, Bookmark, Settings } from 'lucide-react';
import { useReading } from '@/context/ReadingContext';
import { TarotCardBack } from '@/components/tarot';

// Moon logo component
const MoonLogo = ({ size = 80 }) => (
  <svg 
    viewBox="0 0 100 100" 
    width={size} 
    height={size}
    className="animate-float"
  >
    <defs>
      <linearGradient id="moonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--accent-primary)" />
        <stop offset="100%" stopColor="var(--text-muted)" />
      </linearGradient>
    </defs>
    <circle cx="50" cy="50" r="40" fill="none" stroke="url(#moonGradient)" strokeWidth="2" />
    <circle cx="40" cy="50" r="32" fill="var(--bg-main)" />
    {/* Stars */}
    <circle cx="75" cy="25" r="2" fill="var(--accent-primary)" />
    <circle cx="85" cy="45" r="1.5" fill="var(--accent-primary)" />
    <circle cx="70" cy="70" r="1" fill="var(--accent-primary)" />
  </svg>
);

export default function HomePage() {
  const navigate = useNavigate();
  const { readings, drawDailyCard } = useReading();
  const savedCount = readings.length;

  const handleDailyCard = () => {
    drawDailyCard();
    navigate('/reading');
  };

  return (
    <div 
      className="min-h-screen flex flex-col pb-safe"
      style={{ background: 'var(--bg-main)' }}
      data-testid="home-page"
    >
      {/* Header */}
      <header className="flex justify-between items-center p-4 relative z-30">
        <div />
        <button
          onClick={() => navigate('/settings')}
          className="p-2 rounded-full hover:bg-[var(--bg-card)] transition-colors relative z-40"
          data-testid="settings-button"
        >
          <Settings size={24} style={{ color: 'var(--text-muted)' }} />
        </button>
      </header>

      {/* Hero section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-12">
        {/* Logo and title */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="mb-6 flex justify-center">
            <MoonLogo size={100} />
          </div>
          <h1 
            className="font-syne text-3xl font-bold mb-2"
            style={{ color: 'var(--text-main)' }}
          >
            Meridian Tarot
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Unlock the wisdom of the cards
          </p>
        </div>

        {/* Floating cards decoration */}
        <div className="relative w-full max-w-xs h-32 mb-8">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="absolute -left-8 -rotate-12 opacity-60">
                <TarotCardBack size="small" />
              </div>
              <div className="relative z-10">
                <TarotCardBack size="small" className="animate-glow" />
              </div>
              <div className="absolute -right-8 rotate-12 opacity-60">
                <TarotCardBack size="small" />
              </div>
            </div>
          </div>
        </div>

        {/* Main action buttons */}
        <div className="w-full max-w-sm space-y-4 animate-slideUp">
          {/* Primary: Ask a Question */}
          <button
            onClick={() => navigate('/spreads')}
            className="w-full btn btn-primary text-base py-4 gap-3"
            data-testid="ask-question-btn"
          >
            <Sparkles size={20} />
            Ask a Question
          </button>

          {/* Secondary: Daily Card */}
          <button
            onClick={handleDailyCard}
            className="w-full btn btn-secondary text-base py-4 gap-3"
            data-testid="daily-card-btn"
          >
            <Calendar size={20} />
            Daily Card
          </button>

          {/* Saved Readings - always visible */}
          <button
            onClick={() => navigate('/saved')}
            className="w-full btn btn-secondary text-base py-4 gap-3"
            data-testid="saved-readings-btn"
          >
            <Bookmark size={20} />
            Saved Readings
            {savedCount > 0 && (
              <span 
                className="ml-auto px-2 py-0.5 text-xs rounded-full"
                style={{ 
                  background: 'var(--accent-primary)', 
                  color: 'var(--bg-main)' 
                }}
              >
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="p-4 text-center">
        <p 
          className="text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          Trust your intuition
        </p>
      </footer>
    </div>
  );
}
