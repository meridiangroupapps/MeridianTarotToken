// Complete 78-card Tarot deck data
export const TAROT_CARDS = {
  // ==================== MAJOR ARCANA (0-21) ====================
  "the-fool": {
    name: "The Fool",
    type: "major",
    element: "air",
    numerology: 0,
    numeral: "0",
    keywords: {
      upright: ["new beginnings", "innocence", "spontaneity", "free spirit"],
      reversed: ["recklessness", "fear", "poor judgment"]
    }
  },
  "the-magician": {
    name: "The Magician",
    type: "major",
    element: "air",
    numerology: 1,
    numeral: "I",
    keywords: {
      upright: ["manifestation", "willpower", "skill", "concentration"],
      reversed: ["manipulation", "trickery", "untapped potential"]
    }
  },
  "the-high-priestess": {
    name: "The High Priestess",
    type: "major",
    element: "water",
    numerology: 2,
    numeral: "II",
    keywords: {
      upright: ["intuition", "mystery", "inner voice", "wisdom"],
      reversed: ["secrets", "disconnected", "withdrawal"]
    }
  },
  "the-empress": {
    name: "The Empress",
    type: "major",
    element: "earth",
    numerology: 3,
    numeral: "III",
    keywords: {
      upright: ["abundance", "nurturing", "fertility", "nature"],
      reversed: ["dependence", "smothering", "emptiness"]
    }
  },
  "the-emperor": {
    name: "The Emperor",
    type: "major",
    element: "fire",
    numerology: 4,
    numeral: "IV",
    keywords: {
      upright: ["authority", "structure", "control", "fatherhood"],
      reversed: ["tyranny", "rigidity", "coldness"]
    }
  },
  "the-hierophant": {
    name: "The Hierophant",
    type: "major",
    element: "earth",
    numerology: 5,
    numeral: "V",
    keywords: {
      upright: ["tradition", "conformity", "morality", "ethics"],
      reversed: ["rebellion", "subversiveness", "new approaches"]
    }
  },
  "the-lovers": {
    name: "The Lovers",
    type: "major",
    element: "air",
    numerology: 6,
    numeral: "VI",
    keywords: {
      upright: ["love", "harmony", "relationships", "choices"],
      reversed: ["imbalance", "misalignment", "disharmony"]
    }
  },
  "the-chariot": {
    name: "The Chariot",
    type: "major",
    element: "water",
    numerology: 7,
    numeral: "VII",
    keywords: {
      upright: ["willpower", "determination", "success", "control"],
      reversed: ["lack of direction", "aggression", "obstacles"]
    }
  },
  "strength": {
    name: "Strength",
    type: "major",
    element: "fire",
    numerology: 8,
    numeral: "VIII",
    keywords: {
      upright: ["courage", "patience", "compassion", "inner strength"],
      reversed: ["self-doubt", "weakness", "insecurity"]
    }
  },
  "the-hermit": {
    name: "The Hermit",
    type: "major",
    element: "earth",
    numerology: 9,
    numeral: "IX",
    keywords: {
      upright: ["soul searching", "introspection", "guidance", "solitude"],
      reversed: ["isolation", "loneliness", "withdrawal"]
    }
  },
  "wheel-of-fortune": {
    name: "Wheel of Fortune",
    type: "major",
    element: "fire",
    numerology: 10,
    numeral: "X",
    keywords: {
      upright: ["change", "cycles", "fate", "luck"],
      reversed: ["bad luck", "resistance", "breaking cycles"]
    }
  },
  "justice": {
    name: "Justice",
    type: "major",
    element: "air",
    numerology: 11,
    numeral: "XI",
    keywords: {
      upright: ["fairness", "truth", "law", "cause and effect"],
      reversed: ["unfairness", "dishonesty", "unaccountability"]
    }
  },
  "the-hanged-man": {
    name: "The Hanged Man",
    type: "major",
    element: "water",
    numerology: 12,
    numeral: "XII",
    keywords: {
      upright: ["surrender", "letting go", "new perspective", "pause"],
      reversed: ["delays", "resistance", "stalling"]
    }
  },
  "death": {
    name: "Death",
    type: "major",
    element: "water",
    numerology: 13,
    numeral: "XIII",
    keywords: {
      upright: ["transformation", "endings", "change", "transition"],
      reversed: ["resistance to change", "stagnation", "fear"]
    }
  },
  "temperance": {
    name: "Temperance",
    type: "major",
    element: "fire",
    numerology: 14,
    numeral: "XIV",
    keywords: {
      upright: ["balance", "moderation", "patience", "purpose"],
      reversed: ["imbalance", "excess", "lack of harmony"]
    }
  },
  "the-devil": {
    name: "The Devil",
    type: "major",
    element: "earth",
    numerology: 15,
    numeral: "XV",
    keywords: {
      upright: ["bondage", "addiction", "materialism", "shadow self"],
      reversed: ["release", "freedom", "reclaiming power"]
    }
  },
  "the-tower": {
    name: "The Tower",
    type: "major",
    element: "fire",
    numerology: 16,
    numeral: "XVI",
    keywords: {
      upright: ["sudden change", "upheaval", "revelation", "awakening"],
      reversed: ["fear of change", "avoiding disaster", "delaying"]
    }
  },
  "the-star": {
    name: "The Star",
    type: "major",
    element: "air",
    numerology: 17,
    numeral: "XVII",
    keywords: {
      upright: ["hope", "faith", "rejuvenation", "serenity"],
      reversed: ["despair", "disconnection", "lack of faith"]
    }
  },
  "the-moon": {
    name: "The Moon",
    type: "major",
    element: "water",
    numerology: 18,
    numeral: "XVIII",
    keywords: {
      upright: ["illusion", "intuition", "unconscious", "dreams"],
      reversed: ["confusion", "fear", "misinterpretation"]
    }
  },
  "the-sun": {
    name: "The Sun",
    type: "major",
    element: "fire",
    numerology: 19,
    numeral: "XIX",
    keywords: {
      upright: ["joy", "success", "vitality", "positivity"],
      reversed: ["negativity", "depression", "sadness"]
    }
  },
  "judgement": {
    name: "Judgement",
    type: "major",
    element: "fire",
    numerology: 20,
    numeral: "XX",
    keywords: {
      upright: ["rebirth", "inner calling", "absolution", "reflection"],
      reversed: ["self-doubt", "lack of self-awareness", "denial"]
    }
  },
  "the-world": {
    name: "The World",
    type: "major",
    element: "earth",
    numerology: 21,
    numeral: "XXI",
    keywords: {
      upright: ["completion", "accomplishment", "travel", "integration"],
      reversed: ["incompletion", "lack of closure", "shortcuts"]
    }
  },

  // ==================== WANDS (Fire) ====================
  "ace-of-wands": {
    name: "Ace of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 1,
    numeral: "A",
    keywords: {
      upright: ["inspiration", "new opportunities", "growth", "potential"],
      reversed: ["delays", "lack of direction", "missed opportunity"]
    }
  },
  "two-of-wands": {
    name: "Two of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 2,
    numeral: "2",
    keywords: {
      upright: ["planning", "decisions", "discovery", "progress"],
      reversed: ["fear of unknown", "lack of planning", "disorganization"]
    }
  },
  "three-of-wands": {
    name: "Three of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 3,
    numeral: "3",
    keywords: {
      upright: ["expansion", "foresight", "overseas opportunities"],
      reversed: ["obstacles", "delays", "frustration"]
    }
  },
  "four-of-wands": {
    name: "Four of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 4,
    numeral: "4",
    keywords: {
      upright: ["celebration", "harmony", "marriage", "home"],
      reversed: ["lack of support", "transience", "home conflicts"]
    }
  },
  "five-of-wands": {
    name: "Five of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 5,
    numeral: "5",
    keywords: {
      upright: ["competition", "conflict", "rivalry", "disagreement"],
      reversed: ["avoiding conflict", "resolution", "compromise"]
    }
  },
  "six-of-wands": {
    name: "Six of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 6,
    numeral: "6",
    keywords: {
      upright: ["success", "public recognition", "progress", "confidence"],
      reversed: ["egotism", "failure", "lack of recognition"]
    }
  },
  "seven-of-wands": {
    name: "Seven of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 7,
    numeral: "7",
    keywords: {
      upright: ["perseverance", "defensive", "maintaining control"],
      reversed: ["giving up", "overwhelmed", "exhaustion"]
    }
  },
  "eight-of-wands": {
    name: "Eight of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 8,
    numeral: "8",
    keywords: {
      upright: ["speed", "action", "air travel", "movement"],
      reversed: ["delays", "frustration", "waiting"]
    }
  },
  "nine-of-wands": {
    name: "Nine of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 9,
    numeral: "9",
    keywords: {
      upright: ["resilience", "courage", "persistence", "boundaries"],
      reversed: ["exhaustion", "giving up", "overwhelmed"]
    }
  },
  "ten-of-wands": {
    name: "Ten of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 10,
    numeral: "10",
    keywords: {
      upright: ["burden", "responsibility", "hard work", "stress"],
      reversed: ["letting go", "delegation", "breaking point"]
    }
  },
  "page-of-wands": {
    name: "Page of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 11,
    numeral: "P",
    keywords: {
      upright: ["exploration", "excitement", "freedom", "discovery"],
      reversed: ["lack of direction", "procrastination", "hasty decisions"]
    }
  },
  "knight-of-wands": {
    name: "Knight of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 12,
    numeral: "Kn",
    keywords: {
      upright: ["energy", "passion", "adventure", "impulsiveness"],
      reversed: ["haste", "scattered energy", "delays"]
    }
  },
  "queen-of-wands": {
    name: "Queen of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 13,
    numeral: "Q",
    keywords: {
      upright: ["courage", "confidence", "independence", "social butterfly"],
      reversed: ["selfishness", "jealousy", "insecurity"]
    }
  },
  "king-of-wands": {
    name: "King of Wands",
    type: "minor",
    suit: "wands",
    element: "fire",
    numerology: 14,
    numeral: "K",
    keywords: {
      upright: ["leadership", "vision", "entrepreneur", "honor"],
      reversed: ["impulsiveness", "haste", "ruthlessness"]
    }
  },

  // ==================== CUPS (Water) ====================
  "ace-of-cups": {
    name: "Ace of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 1,
    numeral: "A",
    keywords: {
      upright: ["new feelings", "spirituality", "intuition", "love"],
      reversed: ["blocked emotions", "emptiness", "repressed feelings"]
    }
  },
  "two-of-cups": {
    name: "Two of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 2,
    numeral: "2",
    keywords: {
      upright: ["partnership", "unity", "love", "attraction"],
      reversed: ["imbalance", "broken communication", "tension"]
    }
  },
  "three-of-cups": {
    name: "Three of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 3,
    numeral: "3",
    keywords: {
      upright: ["celebration", "friendship", "creativity", "community"],
      reversed: ["overindulgence", "gossip", "isolation"]
    }
  },
  "four-of-cups": {
    name: "Four of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 4,
    numeral: "4",
    keywords: {
      upright: ["contemplation", "apathy", "reevaluation"],
      reversed: ["acceptance", "moving on", "awareness"]
    }
  },
  "five-of-cups": {
    name: "Five of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 5,
    numeral: "5",
    keywords: {
      upright: ["loss", "grief", "disappointment", "regret"],
      reversed: ["acceptance", "moving on", "finding peace"]
    }
  },
  "six-of-cups": {
    name: "Six of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 6,
    numeral: "6",
    keywords: {
      upright: ["nostalgia", "memories", "innocence", "reunion"],
      reversed: ["stuck in past", "naivety", "unrealistic"]
    }
  },
  "seven-of-cups": {
    name: "Seven of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 7,
    numeral: "7",
    keywords: {
      upright: ["choices", "fantasy", "illusion", "wishful thinking"],
      reversed: ["clarity", "reality check", "focused"]
    }
  },
  "eight-of-cups": {
    name: "Eight of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 8,
    numeral: "8",
    keywords: {
      upright: ["walking away", "disappointment", "escapism", "search for truth"],
      reversed: ["stagnation", "fear of change", "avoidance"]
    }
  },
  "nine-of-cups": {
    name: "Nine of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 9,
    numeral: "9",
    keywords: {
      upright: ["wishes fulfilled", "satisfaction", "gratitude", "contentment"],
      reversed: ["dissatisfaction", "greed", "unfulfilled wishes"]
    }
  },
  "ten-of-cups": {
    name: "Ten of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 10,
    numeral: "10",
    keywords: {
      upright: ["harmony", "happiness", "alignment", "family"],
      reversed: ["broken family", "disharmony", "misalignment"]
    }
  },
  "page-of-cups": {
    name: "Page of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 11,
    numeral: "P",
    keywords: {
      upright: ["creative opportunities", "curiosity", "possibility"],
      reversed: ["emotional immaturity", "insecurity", "escapism"]
    }
  },
  "knight-of-cups": {
    name: "Knight of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 12,
    numeral: "Kn",
    keywords: {
      upright: ["romance", "charm", "imagination", "beauty"],
      reversed: ["moodiness", "jealousy", "unrealistic"]
    }
  },
  "queen-of-cups": {
    name: "Queen of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 13,
    numeral: "Q",
    keywords: {
      upright: ["compassion", "calm", "comfort", "emotional security"],
      reversed: ["insecurity", "giving too much", "codependency"]
    }
  },
  "king-of-cups": {
    name: "King of Cups",
    type: "minor",
    suit: "cups",
    element: "water",
    numerology: 14,
    numeral: "K",
    keywords: {
      upright: ["emotional balance", "diplomacy", "compassion"],
      reversed: ["coldness", "moodiness", "manipulation"]
    }
  },

  // ==================== SWORDS (Air) ====================
  "ace-of-swords": {
    name: "Ace of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 1,
    numeral: "A",
    keywords: {
      upright: ["clarity", "breakthrough", "new ideas", "truth"],
      reversed: ["confusion", "chaos", "lack of clarity"]
    }
  },
  "two-of-swords": {
    name: "Two of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 2,
    numeral: "2",
    keywords: {
      upright: ["indecision", "stalemate", "difficult choices"],
      reversed: ["indecision", "confusion", "information overload"]
    }
  },
  "three-of-swords": {
    name: "Three of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 3,
    numeral: "3",
    keywords: {
      upright: ["heartbreak", "grief", "sorrow", "loss"],
      reversed: ["recovery", "forgiveness", "moving on"]
    }
  },
  "four-of-swords": {
    name: "Four of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 4,
    numeral: "4",
    keywords: {
      upright: ["rest", "relaxation", "meditation", "recuperation"],
      reversed: ["restlessness", "burnout", "exhaustion"]
    }
  },
  "five-of-swords": {
    name: "Five of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 5,
    numeral: "5",
    keywords: {
      upright: ["conflict", "defeat", "winning at all costs"],
      reversed: ["reconciliation", "making amends", "past resentment"]
    }
  },
  "six-of-swords": {
    name: "Six of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 6,
    numeral: "6",
    keywords: {
      upright: ["transition", "change", "rite of passage"],
      reversed: ["resistance to change", "unfinished business"]
    }
  },
  "seven-of-swords": {
    name: "Seven of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 7,
    numeral: "7",
    keywords: {
      upright: ["deception", "trickery", "tactics", "strategy"],
      reversed: ["confession", "conscience", "coming clean"]
    }
  },
  "eight-of-swords": {
    name: "Eight of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 8,
    numeral: "8",
    keywords: {
      upright: ["restriction", "imprisonment", "self-victimization"],
      reversed: ["freedom", "release", "taking control"]
    }
  },
  "nine-of-swords": {
    name: "Nine of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 9,
    numeral: "9",
    keywords: {
      upright: ["anxiety", "worry", "fear", "depression"],
      reversed: ["hope", "reaching out", "overcoming fear"]
    }
  },
  "ten-of-swords": {
    name: "Ten of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 10,
    numeral: "10",
    keywords: {
      upright: ["painful endings", "deep wounds", "betrayal", "crisis"],
      reversed: ["recovery", "regeneration", "resisting an end"]
    }
  },
  "page-of-swords": {
    name: "Page of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 11,
    numeral: "P",
    keywords: {
      upright: ["curiosity", "restlessness", "mental energy"],
      reversed: ["deception", "manipulation", "all talk"]
    }
  },
  "knight-of-swords": {
    name: "Knight of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 12,
    numeral: "Kn",
    keywords: {
      upright: ["ambition", "action", "drive", "determination"],
      reversed: ["recklessness", "no direction", "aggression"]
    }
  },
  "queen-of-swords": {
    name: "Queen of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 13,
    numeral: "Q",
    keywords: {
      upright: ["independence", "unbiased", "clear boundaries"],
      reversed: ["cold-hearted", "cruel", "bitterness"]
    }
  },
  "king-of-swords": {
    name: "King of Swords",
    type: "minor",
    suit: "swords",
    element: "air",
    numerology: 14,
    numeral: "K",
    keywords: {
      upright: ["intellect", "authority", "truth", "ethics"],
      reversed: ["manipulation", "cruelty", "dishonesty"]
    }
  },

  // ==================== PENTACLES (Earth) ====================
  "ace-of-pentacles": {
    name: "Ace of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 1,
    numeral: "A",
    keywords: {
      upright: ["opportunity", "prosperity", "new venture", "manifestation"],
      reversed: ["lost opportunity", "lack of planning", "scarcity"]
    }
  },
  "two-of-pentacles": {
    name: "Two of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 2,
    numeral: "2",
    keywords: {
      upright: ["balance", "adaptability", "time management"],
      reversed: ["imbalance", "disorganization", "overwhelm"]
    }
  },
  "three-of-pentacles": {
    name: "Three of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 3,
    numeral: "3",
    keywords: {
      upright: ["teamwork", "collaboration", "learning", "implementation"],
      reversed: ["disharmony", "misalignment", "working alone"]
    }
  },
  "four-of-pentacles": {
    name: "Four of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 4,
    numeral: "4",
    keywords: {
      upright: ["security", "conservation", "frugality", "control"],
      reversed: ["greed", "materialism", "self-protection"]
    }
  },
  "five-of-pentacles": {
    name: "Five of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 5,
    numeral: "5",
    keywords: {
      upright: ["hardship", "loss", "isolation", "worry"],
      reversed: ["recovery", "improvement", "overcoming hardship"]
    }
  },
  "six-of-pentacles": {
    name: "Six of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 6,
    numeral: "6",
    keywords: {
      upright: ["generosity", "charity", "giving", "sharing"],
      reversed: ["selfishness", "debt", "one-sided charity"]
    }
  },
  "seven-of-pentacles": {
    name: "Seven of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 7,
    numeral: "7",
    keywords: {
      upright: ["patience", "investment", "reward", "perseverance"],
      reversed: ["impatience", "lack of reward", "frustration"]
    }
  },
  "eight-of-pentacles": {
    name: "Eight of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 8,
    numeral: "8",
    keywords: {
      upright: ["diligence", "knowledge", "detail", "mastery"],
      reversed: ["perfectionism", "misdirected activity", "lack of quality"]
    }
  },
  "nine-of-pentacles": {
    name: "Nine of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 9,
    numeral: "9",
    keywords: {
      upright: ["luxury", "self-sufficiency", "financial independence"],
      reversed: ["reckless spending", "superficiality", "living beyond means"]
    }
  },
  "ten-of-pentacles": {
    name: "Ten of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 10,
    numeral: "10",
    keywords: {
      upright: ["wealth", "inheritance", "family", "establishment"],
      reversed: ["financial failure", "loneliness", "loss"]
    }
  },
  "page-of-pentacles": {
    name: "Page of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 11,
    numeral: "P",
    keywords: {
      upright: ["manifestation", "financial opportunity", "new job"],
      reversed: ["lack of progress", "procrastination", "missing opportunities"]
    }
  },
  "knight-of-pentacles": {
    name: "Knight of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 12,
    numeral: "Kn",
    keywords: {
      upright: ["efficiency", "routine", "conservatism", "methodical"],
      reversed: ["laziness", "boredom", "feeling stuck"]
    }
  },
  "queen-of-pentacles": {
    name: "Queen of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 13,
    numeral: "Q",
    keywords: {
      upright: ["nurturing", "practical", "providing", "working parent"],
      reversed: ["work-home imbalance", "neglect", "smothering"]
    }
  },
  "king-of-pentacles": {
    name: "King of Pentacles",
    type: "minor",
    suit: "pentacles",
    element: "earth",
    numerology: 14,
    numeral: "K",
    keywords: {
      upright: ["abundance", "security", "control", "discipline"],
      reversed: ["greed", "materialism", "indulgence"]
    }
  }
};

// Suit symbols for display
export const SUIT_SYMBOLS = {
  wands: "🜂", // Fire alchemical symbol
  cups: "🜄", // Water alchemical symbol
  swords: "🜁", // Air alchemical symbol
  pentacles: "🜃" // Earth alchemical symbol
};

// Element colors
export const ELEMENT_COLORS = {
  fire: "#D84315",
  water: "#1976D2",
  air: "#FDD835",
  earth: "#388E3C"
};

export default TAROT_CARDS;
