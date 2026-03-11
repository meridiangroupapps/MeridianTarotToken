import { createContext, useContext, useState, useEffect } from 'react';

const THEMES = [
  { id: 'meridian', name: 'Meridian', description: 'Gold & cosmic depth', isDark: true },
  { id: 'high-contrast-dark', name: 'High Contrast Dark', description: 'OLED black & white', isDark: true },
  { id: 'high-contrast-light', name: 'High Contrast Light', description: 'Bright and crisp', isDark: false },
  { id: 'grayscale-dark', name: 'Grayscale Dark', description: 'Soft dark neutrals', isDark: true },
  { id: 'grayscale-light', name: 'Grayscale Light', description: 'Gentle gray tones', isDark: false },
  { id: 'spring', name: 'Spring', description: 'Fresh pastels', isDark: false },
  { id: 'summer', name: 'Summer', description: 'Warm and vibrant', isDark: false },
  { id: 'fall', name: 'Fall', description: 'Cool earthy tones', isDark: true },
  { id: 'autumn', name: 'Autumn', description: 'Warm harvest', isDark: false },
  { id: 'winter', name: 'Winter', description: 'Cool and crisp', isDark: false },
  { id: 'cosmic', name: 'Cosmic', description: 'Deep space nebula', isDark: true },
  { id: 'minimal', name: 'Minimal', description: 'Clean and focused', isDark: false }
];

const CARD_BACKS = [
  { id: 'mystical', name: 'Mystical', description: 'Celestial & sacred' },
  { id: 'celestial', name: 'Celestial', description: 'Stars & cosmos' },
  { id: 'ornate', name: 'Ornate', description: 'Decorative & detailed' },
  { id: 'minimal', name: 'Minimal', description: 'Clean & simple' }
];

const DEFAULT_SETTINGS = {
  theme: 'meridian',
  cardBack: 'mystical',
  animations: 'subtle',
  showReversals: true,
  saveByDefault: true,
  patternRecognition: true,
  elementalBalance: true,
  dailyCardNotification: false,
  reminderTime: '09:00'
};

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('meridian-settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  // Persist settings
  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem('meridian-settings', JSON.stringify(settings));
    }, 300);
    return () => clearTimeout(timeout);
  }, [settings]);

  const updateSettings = (updates) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const setTheme = (themeId) => {
    updateSettings({ theme: themeId });
  };

  const setCardBack = (cardBackId) => {
    updateSettings({ cardBack: cardBackId });
  };

  const currentTheme = THEMES.find(t => t.id === settings.theme) || THEMES[0];

  return (
    <ThemeContext.Provider value={{
      settings,
      updateSettings,
      setTheme,
      setCardBack,
      currentTheme,
      themes: THEMES,
      cardBacks: CARD_BACKS,
      isDark: currentTheme.isDark
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
