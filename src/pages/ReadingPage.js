import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, Share2, RotateCcw, ChevronRight } from 'lucide-react';
import { useReading } from '@/context/ReadingContext';
import { useTheme } from '@/context/ThemeContext';
import { SPREAD_DEFINITIONS } from '@/data/spreads';
import { TAROT_CARDS } from '@/data/tarotCards';
import { TarotCard, SmartLoading } from '@/components/tarot';

export default function ReadingPage() {
  const navigate = useNavigate();
  const { currentReading, isShuffling, saveReading, readings } = useReading();
  const { settings } = useTheme();
  const [revealedCards, setRevealedCards] = useState(new Set());
  const [isSaved, setIsSaved] = useState(false);

  // Check if already saved
  useEffect(() => {
    if (currentReading) {
      setIsSaved(readings.some(r => r.id === currentReading.id));
    }
  }, [currentReading, readings]);

  // Reset revealed cards when reading changes
  useEffect(() => {
    setRevealedCards(new Set());
  }, [currentReading?.id]);

  // No reading - redirect to home
  if (!currentReading && !isShuffling) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'var(--bg-main)' }}
      >
        <div className="text-center p-6">
          <p style={{ color: 'var(--text-muted)' }} className="mb-4">
            No reading in progress
          </p>
          <button
            onClick={() => navigate('/spreads')}
            className="btn btn-primary"
            data-testid="start-reading-btn"
          >
            Start a Reading
          </button>
        </div>
      </div>
    );
  }

  // Shuffling state
  if (isShuffling) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'var(--bg-main)' }}
        data-testid="reading-shuffling"
      >
        <SmartLoading context="shuffling" />
      </div>
    );
  }

  const spread = SPREAD_DEFINITIONS[currentReading.spreadId];
  const revealedCount = revealedCards.size;
  const allRevealed = revealedCount >= currentReading.cards.length;

  const handleRevealCard = (index) => {
    setRevealedCards(prev => {
      const newSet = new Set(prev);
      newSet.add(index);
      return newSet;
    });
  };

  const handleSave = () => {
    saveReading(currentReading);
    setIsSaved(true);
  };

  const handleNewReading = () => {
    navigate('/spreads');
  };

  return (
    <div 
      className="min-h-screen pb-safe"
      style={{ background: 'var(--bg-main)' }}
      data-testid="reading-page"
    >
      {/* Header */}
      <header 
        className="sticky top-0 z-20 flex items-center justify-between p-4 border-b"
        style={{ 
          background: 'var(--bg-main)', 
          borderColor: 'var(--border-color)' 
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-full hover:bg-[var(--bg-card)] transition-colors"
            data-testid="back-home-btn"
          >
            <ArrowLeft size={20} style={{ color: 'var(--text-main)' }} />
          </button>
          <div>
            <h1 
              className="font-syne text-lg font-bold"
              style={{ color: 'var(--text-main)' }}
            >
              {spread?.name || 'Reading'}
            </h1>
            <p 
              className="text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              {revealedCount} of {currentReading.cards.length} revealed
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isSaved && settings.saveByDefault === false && (
            <button
              onClick={handleSave}
              className="p-2 rounded-full hover:bg-[var(--bg-card)] transition-colors"
              data-testid="save-reading-btn"
            >
              <Bookmark size={20} style={{ color: 'var(--text-muted)' }} />
            </button>
          )}
        </div>
      </header>

      {/* Question if provided */}
      {currentReading.question && (
        <div 
          className="p-4 border-b"
          style={{ borderColor: 'var(--border-color)' }}
        >
          <p 
            className="text-sm italic text-center"
            style={{ color: 'var(--text-muted)' }}
          >
            "{currentReading.question}"
          </p>
        </div>
      )}

      {/* Reveal All button for multi-card spreads */}
      {currentReading.cards.length > 1 && !allRevealed && (
        <div className="px-4 pt-4">
          <button
            onClick={() => {
              const allIndices = new Set(currentReading.cards.map((_, i) => i));
              setRevealedCards(allIndices);
            }}
            className="w-full btn btn-secondary text-sm py-2"
            data-testid="reveal-all-btn"
          >
            Reveal All Cards
          </button>
        </div>
      )}

      {/* Cards grid */}
      <div className="p-4">
        <div className={`flex flex-wrap justify-center gap-6 ${
          currentReading.cards.length <= 3 ? 'md:flex-nowrap' :
          currentReading.cards.length <= 6 ? '' : ''
        }`}>
          {currentReading.cards.map((card, index) => {
            const position = spread?.positions[index];
            const isRevealed = revealedCards.has(index);

            return (
              <div 
                key={`${card.cardId}-${index}`}
                className={`animate-slideUp stagger-${Math.min(index + 1, 12)}`}
                style={{ 
                  opacity: 0, 
                  animationFillMode: 'forwards'
                }}
              >
                <TarotCard
                  cardId={card.cardId}
                  orientation={card.orientation}
                  position={position}
                  isRevealed={isRevealed}
                  onReveal={() => handleRevealCard(index)}
                  size={currentReading.cards.length > 6 ? 'small' : 'normal'}
                />
              </div>
            );
          })}
        </div>

        {/* Tap to reveal hint */}
        {!allRevealed && (
          <p 
            className="text-center text-sm mt-6 animate-pulse"
            style={{ color: 'var(--text-muted)' }}
          >
            Tap any card to reveal ({revealedCount} of {currentReading.cards.length})
          </p>
        )}
      </div>

      {/* Insights section - shows after 1+ cards revealed */}
      {revealedCount >= 1 && (
        <div className="p-4 space-y-4 animate-slideUp">
          {/* Pattern insight - only shows when detected */}
          {currentReading.patternInsight && settings.patternRecognition && (
            <div 
              className="p-4 rounded-xl"
              style={{ 
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)'
              }}
              data-testid="pattern-insight"
            >
              <h3 
                className="font-syne font-bold text-sm mb-2"
                style={{ color: 'var(--accent-primary)' }}
              >
                Pattern Detected
              </h3>
              <p style={{ color: 'var(--text-main)' }}>
                {currentReading.patternInsight}
              </p>
            </div>
          )}

          {/* Elemental balance */}
          {currentReading.elementalBalance && settings.elementalBalance && (
            <div 
              className="p-4 rounded-xl"
              style={{ 
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)'
              }}
              data-testid="elemental-balance"
            >
              <h3 
                className="font-syne font-bold text-sm mb-2"
                style={{ color: 'var(--accent-primary)' }}
              >
                Elemental Balance
              </h3>
              <p style={{ color: 'var(--text-main)' }}>
                {currentReading.elementalBalance}
              </p>
            </div>
          )}

          {/* Card summaries for revealed cards */}
          {revealedCount > 0 && (
            <div 
              className="p-4 rounded-xl"
              style={{ 
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)'
              }}
              data-testid="card-summaries"
            >
              <h3 
                className="font-syne font-bold text-sm mb-3"
                style={{ color: 'var(--accent-primary)' }}
              >
                Card Meanings
              </h3>
              <div className="space-y-2">
                {currentReading.cards.map((card, index) => {
                  if (!revealedCards.has(index)) return null;
                  const cardData = TAROT_CARDS[card.cardId];
                  const position = spread?.positions[index];
                  const keyword = card.orientation === 'upright' 
                    ? cardData.keywords.upright[0] 
                    : cardData.keywords.reversed[0];

                  return (
                    <div 
                      key={`summary-${index}`}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span 
                        className="px-2 py-0.5 rounded text-xs font-medium shrink-0"
                        style={{ 
                          background: 'var(--accent-glow)',
                          color: 'var(--accent-primary)'
                        }}
                      >
                        {position?.name}
                      </span>
                      <span style={{ color: 'var(--text-main)' }} className="font-medium">
                        {cardData.name}
                      </span>
                      {card.orientation === 'reversed' && (
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>(R)</span>
                      )}
                      <span style={{ color: 'var(--text-muted)' }}>— {keyword}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action buttons - after all cards revealed */}
      {allRevealed && (
        <div className="p-4 animate-slideUp">
          <div className="flex gap-3">
            {!isSaved && (
              <button
                onClick={handleSave}
                className="flex-1 btn btn-secondary gap-2"
                data-testid="save-final-btn"
              >
                <Bookmark size={18} />
                Save
              </button>
            )}
            <button
              onClick={handleNewReading}
              className="flex-1 btn btn-primary gap-2"
              data-testid="new-reading-btn"
            >
              <RotateCcw size={18} />
              New Reading
            </button>
          </div>

          {isSaved && (
            <p 
              className="text-center text-sm mt-3"
              style={{ color: 'var(--text-muted)' }}
            >
              Reading saved to your history
            </p>
          )}
        </div>
      )}
    </div>
  );
}
