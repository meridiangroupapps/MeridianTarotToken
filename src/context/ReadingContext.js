import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TAROT_CARDS } from '@/data/tarotCards';
import { SPREAD_DEFINITIONS } from '@/data/spreads';
import { useTheme } from './ThemeContext';

const STORAGE_KEY = 'meridian-readings';

const ReadingContext = createContext(null);

// Pattern detection functions
const detectPatterns = (cards) => {
  if (!cards || cards.length === 0) return null;
  
  const cardData = cards.map(c => ({
    ...c,
    data: TAROT_CARDS[c.cardId] || {}
  }));

  // Death leads to joy pattern
  const deathIdx = cardData.findIndex(c => c.cardId === 'death' && c.orientation === 'upright');
  const joyIdx = cardData.findIndex(c => 
    ['ten-of-cups', 'the-sun', 'the-world', 'nine-of-cups'].includes(c.cardId) && 
    c.orientation === 'upright'
  );
  if (deathIdx !== -1 && joyIdx !== -1 && deathIdx < joyIdx) {
    return 'A need for rebirth will lead to joy';
  }

  // Major arcana trio (3+)
  const majorCount = cardData.filter(c => c.data.type === 'major').length;
  if (majorCount >= 3) {
    return 'Major life forces are at work - significant changes ahead';
  }

  // Fire overload (3+)
  const fireCount = cardData.filter(c => c.data.element === 'fire').length;
  if (fireCount >= 3) {
    return 'Much passion and willpower - channel it wisely or risk burnout';
  }

  // Water dominance (3+)
  const waterCount = cardData.filter(c => c.data.element === 'water').length;
  if (waterCount >= 3) {
    return 'Deep emotions and intuition flow through this reading';
  }

  // Mostly reversed (60%+)
  const reversedCount = cardData.filter(c => c.orientation === 'reversed').length;
  if (cards.length >= 3 && reversedCount >= cards.length * 0.6) {
    return 'Strong resistance to change - inner work needed';
  }

  // Completion cycle (has 10 and 1/Ace)
  const hasTen = cardData.some(c => c.data.numerology === 10);
  const hasAce = cardData.some(c => c.data.numerology === 1);
  if (hasTen && hasAce) {
    return 'An ending creates space for a new beginning';
  }

  // Tower moment
  const hasTower = cardData.some(c => c.cardId === 'the-tower');
  if (hasTower) {
    return 'Sudden change or revelation is at hand';
  }

  // The Star appears - hope pattern
  const hasStar = cardData.some(c => c.cardId === 'the-star' && c.orientation === 'upright');
  if (hasStar) {
    return 'Hope and healing light the way forward';
  }

  // The Moon appears - illusion pattern
  const hasMoon = cardData.some(c => c.cardId === 'the-moon');
  if (hasMoon) {
    return 'Things may not be as they appear - trust your intuition';
  }

  // Cups emphasis (2+ for smaller spreads)
  const cupsCount = cardData.filter(c => c.data.suit === 'cups').length;
  if (cupsCount >= 2) {
    return 'Emotional connections and relationships are highlighted';
  }

  // Swords emphasis (2+)
  const swordsCount = cardData.filter(c => c.data.suit === 'swords').length;
  if (swordsCount >= 2) {
    return 'Mental clarity and decision-making are key themes';
  }

  // Pentacles emphasis (2+)
  const pentaclesCount = cardData.filter(c => c.data.suit === 'pentacles').length;
  if (pentaclesCount >= 2) {
    return 'Material matters and practical concerns take focus';
  }

  // Wands emphasis (2+)
  const wandsCount = cardData.filter(c => c.data.suit === 'wands').length;
  if (wandsCount >= 2) {
    return 'Creative energy and action drive this situation';
  }

  // Major arcana pair (2+)
  if (majorCount >= 2) {
    return 'Significant archetypal forces are influencing your path';
  }

  // Single reversed in small spread
  if (cards.length <= 3 && reversedCount === 1) {
    return 'A blocked energy requires attention';
  }

  // Court cards present
  const courtCards = cardData.filter(c => 
    ['page', 'knight', 'queen', 'king'].some(rank => c.cardId.includes(rank))
  );
  if (courtCards.length >= 2) {
    return 'People or personality aspects play important roles';
  }

  return null;
};

const analyzeElements = (cards) => {
  if (!cards || cards.length === 0) return null;
  
  const elements = { fire: 0, water: 0, air: 0, earth: 0 };
  
  cards.forEach(c => {
    const cardData = TAROT_CARDS[c.cardId];
    if (cardData?.element && elements[cardData.element] !== undefined) {
      elements[cardData.element]++;
    }
  });

  const sorted = Object.entries(elements).sort((a, b) => b[1] - a[1]);
  const dominant = sorted[0];

  // Lower threshold to 2+ for elemental insight
  if (dominant[1] >= 2) {
    const themes = {
      fire: 'Passion and willpower drive this situation',
      water: 'Emotions and intuition guide you',
      air: 'Thoughts and communication are key',
      earth: 'Practical matters and stability matter most'
    };
    return themes[dominant[0]];
  }
  return null;
};

export const ReadingProvider = ({ children }) => {
  const { settings } = useTheme();
  const [readings, setReadings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [currentReading, setCurrentReading] = useState(null);
  const [isShuffling, setIsShuffling] = useState(false);

  // Persist readings
  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readings));
    }, 300);
    return () => clearTimeout(timeout);
  }, [readings]);

  // Draw cards for a spread
  const drawCards = useCallback((spreadId, question = null) => {
    const spread = SPREAD_DEFINITIONS[spreadId];
    if (!spread) return null;

    setIsShuffling(true);

    // Shuffle deck
    const allCardIds = Object.keys(TAROT_CARDS);
    const shuffled = [...allCardIds].sort(() => Math.random() - 0.5);
    const drawnIds = shuffled.slice(0, spread.cardCount);

    // Create card objects with positions
    const cards = drawnIds.map((cardId, index) => {
      let orientation = 'upright';
      if (settings.showReversals && Math.random() < 0.3) {
        orientation = 'reversed';
      }
      return {
        cardId,
        position: spread.positions[index].id,
        orientation
      };
    });

    // Detect patterns if enabled
    const patternInsight = settings.patternRecognition ? detectPatterns(cards) : null;
    const elementalBalance = settings.elementalBalance ? analyzeElements(cards) : null;

    const reading = {
      id: `reading-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      spreadId,
      cards,
      patternInsight,
      elementalBalance,
      question,
      timestamp: new Date().toISOString()
    };

    setTimeout(() => {
      setCurrentReading(reading);
      setIsShuffling(false);
    }, 1500); // Shuffle animation duration

    return reading;
  }, [settings.showReversals, settings.patternRecognition, settings.elementalBalance]);

  // Draw daily card
  const drawDailyCard = useCallback(() => {
    const today = new Date().toDateString();
    const existingDaily = readings.find(r => 
      r.spreadId === 'one-card-insight' && 
      new Date(r.timestamp).toDateString() === today
    );

    if (existingDaily) {
      setCurrentReading(existingDaily);
      return existingDaily;
    }

    return drawCards('one-card-insight', 'Daily guidance');
  }, [readings, drawCards]);

  // Save current reading
  const saveReading = useCallback((reading = currentReading) => {
    if (!reading) return;
    
    setReadings(prev => {
      // Avoid duplicates
      if (prev.some(r => r.id === reading.id)) {
        return prev;
      }
      return [reading, ...prev];
    });
  }, [currentReading]);

  // Delete reading
  const deleteReading = useCallback((readingId) => {
    setReadings(prev => prev.filter(r => r.id !== readingId));
  }, []);

  // Clear all readings
  const clearReadings = useCallback(() => {
    setReadings([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Load a saved reading
  const loadReading = useCallback((readingId) => {
    const reading = readings.find(r => r.id === readingId);
    if (reading) {
      setCurrentReading(reading);
    }
    return reading;
  }, [readings]);

  return (
    <ReadingContext.Provider value={{
      readings,
      currentReading,
      setCurrentReading,
      isShuffling,
      drawCards,
      drawDailyCard,
      saveReading,
      deleteReading,
      clearReadings,
      loadReading,
      detectPatterns,
      analyzeElements
    }}>
      {children}
    </ReadingContext.Provider>
  );
};

export const useReading = () => {
  const context = useContext(ReadingContext);
  if (!context) {
    throw new Error('useReading must be used within a ReadingProvider');
  }
  return context;
};

export default ReadingContext;
