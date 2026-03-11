import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Calendar, Eye } from 'lucide-react';
import { useReading } from '@/context/ReadingContext';
import { SPREAD_DEFINITIONS } from '@/data/spreads';
import { TAROT_CARDS } from '@/data/tarotCards';

export default function SavedReadingsPage() {
  const navigate = useNavigate();
  const { readings, deleteReading, loadReading } = useReading();

  const handleViewReading = (readingId) => {
    loadReading(readingId);
    navigate('/reading');
  };

  const handleDelete = (e, readingId) => {
    e.stopPropagation();
    if (window.confirm('Delete this reading?')) {
      deleteReading(readingId);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div 
      className="min-h-screen pb-safe"
      style={{ background: 'var(--bg-main)' }}
      data-testid="saved-readings-page"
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
          data-testid="saved-back-btn"
        >
          <ArrowLeft size={20} style={{ color: 'var(--text-main)' }} />
        </button>
        <div>
          <h1 
            className="font-syne text-xl font-bold"
            style={{ color: 'var(--text-main)' }}
          >
            Saved Readings
          </h1>
          <p 
            className="text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            {readings.length} reading{readings.length !== 1 ? 's' : ''} saved
          </p>
        </div>
      </header>

      {/* Empty state */}
      {readings.length === 0 && (
        <div className="flex flex-col items-center justify-center p-8 text-center">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
            style={{ background: 'var(--bg-card)' }}
          >
            <Calendar size={24} style={{ color: 'var(--text-muted)' }} />
          </div>
          <h2 
            className="font-syne font-bold mb-2"
            style={{ color: 'var(--text-main)' }}
          >
            No saved readings yet
          </h2>
          <p 
            className="text-sm mb-6"
            style={{ color: 'var(--text-muted)' }}
          >
            Your reading history will appear here
          </p>
          <button
            onClick={() => navigate('/spreads')}
            className="btn btn-primary"
            data-testid="start-reading-saved-btn"
          >
            Start a Reading
          </button>
        </div>
      )}

      {/* Readings list */}
      {readings.length > 0 && (
        <div className="p-4 space-y-3">
          {readings.map((reading, index) => {
            const spread = SPREAD_DEFINITIONS[reading.spreadId];
            const firstCard = reading.cards[0];
            const cardData = TAROT_CARDS[firstCard?.cardId];

            return (
              <div
                key={reading.id}
                onClick={() => handleViewReading(reading.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] animate-slideUp stagger-${Math.min(index + 1, 10)}`}
                style={{ 
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  opacity: 0,
                  animationFillMode: 'forwards'
                }}
                data-testid={`reading-item-${reading.id}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    {/* Spread name */}
                    <h3 
                      className="font-syne font-bold"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {spread?.name || 'Reading'}
                    </h3>
                    
                    {/* Date */}
                    <div 
                      className="flex items-center gap-1 text-xs mt-1"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Calendar size={12} />
                      {formatDate(reading.timestamp)}
                    </div>

                    {/* Question if provided */}
                    {reading.question && (
                      <p 
                        className="text-sm italic mt-2 truncate"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        "{reading.question}"
                      </p>
                    )}

                    {/* Card preview */}
                    <div className="flex gap-2 mt-3">
                      {reading.cards.slice(0, 4).map((card, i) => {
                        const cData = TAROT_CARDS[card.cardId];
                        return (
                          <span 
                            key={`${card.cardId}-${i}`}
                            className="text-xs px-2 py-1 rounded truncate max-w-20"
                            style={{ 
                              background: 'var(--bg-main)',
                              color: 'var(--text-muted)'
                            }}
                          >
                            {cData?.name?.split(' ').slice(-1)[0]}
                          </span>
                        );
                      })}
                      {reading.cards.length > 4 && (
                        <span 
                          className="text-xs px-2 py-1"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          +{reading.cards.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Pattern insight preview */}
                    {reading.patternInsight && (
                      <p 
                        className="text-xs mt-2 px-2 py-1 rounded truncate"
                        style={{ 
                          background: 'var(--accent-glow)',
                          color: 'var(--accent-primary)'
                        }}
                      >
                        {reading.patternInsight}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={(e) => handleDelete(e, reading.id)}
                      className="p-2 rounded-full hover:bg-[var(--bg-main)] transition-colors"
                      data-testid={`delete-${reading.id}`}
                    >
                      <Trash2 size={16} style={{ color: 'var(--text-muted)' }} />
                    </button>
                    <div 
                      className="p-2 rounded-full"
                      style={{ background: 'var(--accent-glow)' }}
                    >
                      <Eye size={16} style={{ color: 'var(--accent-primary)' }} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
