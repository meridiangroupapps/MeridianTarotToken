import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Palette, BookOpen, Bell, Trash2, Info } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useReading } from '@/context/ReadingContext';
import { CardBack } from '@/components/tarot';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { 
    settings, 
    updateSettings, 
    setTheme, 
    setCardBack,
    themes, 
    cardBacks, 
    currentTheme 
  } = useTheme();
  const { clearReadings, readings } = useReading();
  const [activeSection, setActiveSection] = useState('appearance');

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to delete all saved readings? This cannot be undone.')) {
      clearReadings();
    }
  };

  return (
    <div 
      className="min-h-screen pb-safe"
      style={{ background: 'var(--bg-main)' }}
      data-testid="settings-page"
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
          data-testid="settings-back-btn"
        >
          <ArrowLeft size={20} style={{ color: 'var(--text-main)' }} />
        </button>
        <h1 
          className="font-syne text-xl font-bold"
          style={{ color: 'var(--text-main)' }}
        >
          Settings
        </h1>
      </header>

      {/* Section tabs */}
      <div 
        className="flex border-b overflow-x-auto"
        style={{ borderColor: 'var(--border-color)' }}
      >
        {[
          { id: 'appearance', label: 'Appearance', icon: Palette },
          { id: 'reading', label: 'Reading', icon: BookOpen },
          { id: 'data', label: 'Data', icon: Trash2 }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                activeSection === tab.id ? 'border-b-2' : ''
              }`}
              style={{ 
                color: activeSection === tab.id ? 'var(--accent-primary)' : 'var(--text-muted)',
                borderColor: activeSection === tab.id ? 'var(--accent-primary)' : 'transparent'
              }}
              data-testid={`tab-${tab.id}`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Appearance Section */}
        {activeSection === 'appearance' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Theme Selection */}
            <section>
              <h2 
                className="font-syne font-bold text-lg mb-2"
                style={{ color: 'var(--text-main)' }}
              >
                Theme
              </h2>
              <p 
                className="text-sm mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                {currentTheme.description}
              </p>
              
              <div className="grid grid-cols-3 gap-3">
                {themes.map(theme => (
                  <button
                    key={theme.id}
                    onClick={() => setTheme(theme.id)}
                    className={`relative p-3 rounded-xl text-center transition-all ${
                      settings.theme === theme.id ? 'ring-2' : ''
                    }`}
                    style={{ 
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      ringColor: 'var(--accent-primary)'
                    }}
                    data-testid={`theme-${theme.id}`}
                  >
                    {/* Theme preview circle */}
                    <div 
                      className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-lg"
                      style={{ 
                        background: theme.isDark ? '#1a1a2e' : '#f5f5f5',
                        border: '2px solid var(--border-color)'
                      }}
                    >
                      {theme.isDark ? '🌙' : '☀️'}
                    </div>
                    <span 
                      className="text-xs font-medium block truncate"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {theme.name}
                    </span>
                    
                    {settings.theme === theme.id && (
                      <div 
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: 'var(--accent-primary)' }}
                      >
                        <Check size={12} style={{ color: 'var(--bg-main)' }} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Card Back Selection */}
            <section>
              <h2 
                className="font-syne font-bold text-lg mb-2"
                style={{ color: 'var(--text-main)' }}
              >
                Card Back Style
              </h2>
              <p 
                className="text-sm mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                Choose your card back design
              </p>
              
              <div className="flex gap-4 overflow-x-auto pb-2">
                {cardBacks.map(back => (
                  <button
                    key={back.id}
                    onClick={() => setCardBack(back.id)}
                    className={`flex-shrink-0 relative transition-all ${
                      settings.cardBack === back.id ? 'ring-2 ring-[var(--accent-primary)]' : ''
                    }`}
                    style={{ borderRadius: '12px' }}
                    data-testid={`cardback-${back.id}`}
                  >
                    <div className="w-20 h-30 rounded-xl overflow-hidden">
                      <CardBack variant={back.id} />
                    </div>
                    <span 
                      className="block text-xs text-center mt-2 font-medium"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {back.name}
                    </span>
                    
                    {settings.cardBack === back.id && (
                      <div 
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: 'var(--accent-primary)' }}
                      >
                        <Check size={12} style={{ color: 'var(--bg-main)' }} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Animation Level */}
            <section>
              <h2 
                className="font-syne font-bold text-lg mb-4"
                style={{ color: 'var(--text-main)' }}
              >
                Animations
              </h2>
              
              <div className="flex gap-2">
                {['none', 'subtle', 'full'].map(level => (
                  <button
                    key={level}
                    onClick={() => updateSettings({ animations: level })}
                    className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                      settings.animations === level ? '' : ''
                    }`}
                    style={{ 
                      background: settings.animations === level ? 'var(--accent-primary)' : 'var(--bg-card)',
                      color: settings.animations === level ? 'var(--bg-main)' : 'var(--text-main)',
                      border: '1px solid var(--border-color)'
                    }}
                    data-testid={`animation-${level}`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Reading Preferences Section */}
        {activeSection === 'reading' && (
          <div className="space-y-4 animate-fadeIn">
            <h2 
              className="font-syne font-bold text-lg mb-4"
              style={{ color: 'var(--text-main)' }}
            >
              Reading Preferences
            </h2>

            {[
              {
                key: 'showReversals',
                title: 'Include Reversals',
                description: 'Shuffle reversed cards for deeper insight'
              },
              {
                key: 'saveByDefault',
                title: 'Auto-Save Readings',
                description: 'Save all readings to history automatically'
              },
              {
                key: 'patternRecognition',
                title: 'Pattern Recognition',
                description: 'Detect card patterns and relationships'
              },
              {
                key: 'elementalBalance',
                title: 'Show Elemental Balance',
                description: 'Display elemental composition of spreads'
              }
            ].map(pref => (
              <div 
                key={pref.key}
                className="flex items-center justify-between p-4 rounded-xl"
                style={{ 
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div className="flex-1">
                  <h3 
                    className="font-medium"
                    style={{ color: 'var(--text-main)' }}
                  >
                    {pref.title}
                  </h3>
                  <p 
                    className="text-sm"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {pref.description}
                  </p>
                </div>
                <button
                  onClick={() => updateSettings({ [pref.key]: !settings[pref.key] })}
                  className={`toggle-switch ${settings[pref.key] ? 'active' : ''}`}
                  data-testid={`toggle-${pref.key}`}
                />
              </div>
            ))}
          </div>
        )}

        {/* Data Management Section */}
        {activeSection === 'data' && (
          <div className="space-y-6 animate-fadeIn">
            <section>
              <h2 
                className="font-syne font-bold text-lg mb-4"
                style={{ color: 'var(--text-main)' }}
              >
                Data Management
              </h2>

              {/* Reading history stats */}
              <div 
                className="p-4 rounded-xl mb-4"
                style={{ 
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div className="flex justify-between items-center">
                  <span style={{ color: 'var(--text-main)' }}>Saved Readings</span>
                  <span 
                    className="font-bold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {readings.length}
                  </span>
                </div>
              </div>

              {/* Clear history */}
              <button
                onClick={handleClearHistory}
                disabled={readings.length === 0}
                className="w-full p-4 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                style={{ 
                  background: 'var(--bg-card)',
                  border: '1px solid #DC2626',
                  color: '#DC2626'
                }}
                data-testid="clear-history-btn"
              >
                <Trash2 size={18} />
                Clear All Reading History
              </button>
              <p 
                className="text-xs text-center mt-2"
                style={{ color: 'var(--text-muted)' }}
              >
                This action cannot be undone
              </p>
            </section>

            {/* About */}
            <section>
              <h2 
                className="font-syne font-bold text-lg mb-4"
                style={{ color: 'var(--text-main)' }}
              >
                About
              </h2>
              
              <div 
                className="p-4 rounded-xl text-center"
                style={{ 
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <h3 
                  className="font-syne font-bold text-lg"
                  style={{ color: 'var(--text-main)' }}
                >
                  Meridian Tarot
                </h3>
                <p 
                  className="text-sm mt-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Version 1.0.0
                </p>
                <p 
                  className="text-sm mt-4"
                  style={{ color: 'var(--text-muted)' }}
                >
                  A modern tarot experience with pattern recognition and 12 beautiful themes.
                </p>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
