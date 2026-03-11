import { TarotCardBack } from './TarotCard';
import { useTheme } from '@/context/ThemeContext';

// Shuffle animation component
export const ShuffleAnimation = ({ cardCount = 5 }) => {
  const { settings } = useTheme();

  return (
    <div 
      className="flex items-center justify-center py-12"
      data-testid="shuffle-animation"
    >
      <div className="relative w-40 h-56">
        {/* Stack of cards with shuffle animation */}
        {Array.from({ length: cardCount }).map((_, i) => (
          <div
            key={i}
            className="absolute top-0 left-0 animate-shuffle"
            style={{
              animationDelay: `${i * 0.1}s`,
              transform: `translateX(${i * 2}px) rotate(${(i - 2) * 2}deg)`,
              zIndex: cardCount - i
            }}
          >
            <TarotCardBack 
              variant={settings.cardBack} 
              size="normal"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// Loading spinner for readings
export const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div 
    className="flex flex-col items-center justify-center gap-4 py-12"
    data-testid="loading-spinner"
  >
    <div 
      className="w-10 h-10 border-2 border-[var(--border-color)] border-t-[var(--accent-primary)] rounded-full animate-spin"
    />
    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
      {text}
    </p>
  </div>
);

// Mystical loading messages
export const SmartLoading = ({ context = 'shuffling' }) => {
  const messages = {
    shuffling: 'Weaving your fate into the cards...',
    drawing: 'The universe is selecting your message...',
    interpreting: 'Decoding cosmic symbols...',
    saving: 'Etching this moment into the akashic records...'
  };

  return (
    <div 
      className="flex flex-col items-center justify-center gap-6 py-12 animate-fadeIn"
      data-testid="smart-loading"
    >
      <ShuffleAnimation />
      <p 
        className="text-center font-medium animate-pulse"
        style={{ color: 'var(--text-main)' }}
      >
        {messages[context] || messages.shuffling}
      </p>
    </div>
  );
};

export default ShuffleAnimation;
