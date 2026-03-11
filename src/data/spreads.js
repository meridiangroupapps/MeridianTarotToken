// Spread definitions for tarot readings
export const SPREAD_DEFINITIONS = {
  "one-card-insight": {
    name: "One-Card Insight",
    description: "A single message for the moment",
    cardCount: 1,
    category: "quick",
    positions: [{
      id: "insight",
      name: "Insight",
      description: "The energy and guidance for this moment"
    }]
  },
  
  "past-present-future": {
    name: "Past / Present / Future",
    description: "A simple timeline of your journey",
    cardCount: 3,
    category: "three-card",
    positions: [
      { id: "past", name: "Past", description: "What has led to this moment" },
      { id: "present", name: "Present", description: "Your current situation" },
      { id: "future", name: "Future", description: "Where this path leads" }
    ]
  },
  
  "mind-body-spirit": {
    name: "Mind / Body / Spirit",
    description: "A holistic check-in for balance",
    cardCount: 3,
    category: "three-card",
    positions: [
      { id: "mind", name: "Mind", description: "Your mental and intellectual state" },
      { id: "body", name: "Body", description: "Physical reality and actions" },
      { id: "spirit", name: "Spirit", description: "Your spiritual and emotional self" }
    ]
  },
  
  "situation-challenge-advice": {
    name: "Situation / Challenge / Advice",
    description: "Clarifies what's happening and how to move forward",
    cardCount: 3,
    category: "three-card",
    positions: [
      { id: "situation", name: "Situation", description: "What is happening" },
      { id: "challenge", name: "Challenge", description: "The obstacle to overcome" },
      { id: "advice", name: "Advice", description: "Guidance for clarity" }
    ]
  },
  
  "block-release-receive": {
    name: "Block / Release / Receive",
    description: "Clear the path to abundance",
    cardCount: 3,
    category: "three-card",
    positions: [
      { id: "block", name: "Block", description: "What's holding you back" },
      { id: "release", name: "Release", description: "What to let go" },
      { id: "receive", name: "Receive", description: "What awaits you" }
    ]
  },
  
  "inner-child-spread": {
    name: "Inner Child Spread",
    description: "Connect with your younger self",
    cardCount: 3,
    category: "three-card",
    positions: [
      { id: "child", name: "Inner Child", description: "Your youthful essence" },
      { id: "wound", name: "Wound", description: "What hurt them" },
      { id: "healing", name: "Healing", description: "How to nurture them" }
    ]
  },
  
  "shadow-work-spread": {
    name: "Shadow Work Spread",
    description: "Illuminate your inner darkness",
    cardCount: 4,
    category: "energy",
    positions: [
      { id: "shadow", name: "Shadow", description: "What you hide from yourself" },
      { id: "root", name: "Root", description: "Where this began" },
      { id: "lesson", name: "Lesson", description: "What it teaches" },
      { id: "integration", name: "Integration", description: "How to heal" }
    ]
  },
  
  "four-elements-spread": {
    name: "Four Elements Spread",
    description: "Balance the elemental energies",
    cardCount: 4,
    category: "energy",
    positions: [
      { id: "fire", name: "Fire", description: "Passion and will" },
      { id: "water", name: "Water", description: "Emotions and intuition" },
      { id: "air", name: "Air", description: "Mind and communication" },
      { id: "earth", name: "Earth", description: "Material and physical" }
    ]
  },
  
  "decision-spread": {
    name: "Decision Spread",
    description: "Navigate choices with clarity",
    cardCount: 5,
    category: "major",
    positions: [
      { id: "situation", name: "Situation", description: "The context" },
      { id: "option-a", name: "Option A", description: "First path" },
      { id: "option-b", name: "Option B", description: "Second path" },
      { id: "advice", name: "Advice", description: "Wisdom for choosing" },
      { id: "outcome", name: "Outcome", description: "Result of decision" }
    ]
  },
  
  "career-path-spread": {
    name: "Career Path Spread",
    description: "Guidance for professional direction",
    cardCount: 5,
    category: "major",
    positions: [
      { id: "current", name: "Current", description: "Where you are now" },
      { id: "skills", name: "Skills", description: "Your strengths" },
      { id: "challenges", name: "Challenges", description: "Obstacles ahead" },
      { id: "opportunity", name: "Opportunity", description: "Path to growth" },
      { id: "fulfillment", name: "Fulfillment", description: "True success for you" }
    ]
  },
  
  "relationship-spread": {
    name: "Relationship Spread",
    description: "Deep dive into connection and partnership",
    cardCount: 6,
    category: "relationship",
    positions: [
      { id: "you", name: "You", description: "Your energy in the connection" },
      { id: "partner", name: "Partner", description: "Their energy in the connection" },
      { id: "connection", name: "Connection", description: "The space between you" },
      { id: "strengths", name: "Strengths", description: "What unites you" },
      { id: "challenges", name: "Challenges", description: "What tests you" },
      { id: "potential", name: "Potential", description: "Where this can grow" }
    ]
  },
  
  "celtic-cross": {
    name: "Celtic Cross",
    description: "Ten-card full diagnostic of your situation",
    cardCount: 10,
    category: "major",
    positions: [
      { id: "present", name: "Present", description: "The heart of the matter" },
      { id: "challenge", name: "Challenge", description: "Crossing influences" },
      { id: "root", name: "Root", description: "Foundation beneath" },
      { id: "past", name: "Past", description: "Recent past influences" },
      { id: "goal", name: "Goal", description: "Hopes and fears" },
      { id: "future", name: "Future", description: "Immediate future" },
      { id: "self", name: "Self", description: "Your approach" },
      { id: "environment", name: "Environment", description: "External influences" },
      { id: "guidance", name: "Guidance", description: "Higher perspective" },
      { id: "outcome", name: "Outcome", description: "Resolution" }
    ]
  },
  
  "year-ahead-spread": {
    name: "Year-Ahead Spread",
    description: "Monthly guidance for the coming year",
    cardCount: 12,
    category: "major",
    positions: [
      { id: "jan", name: "January", description: "Month 1 energy" },
      { id: "feb", name: "February", description: "Month 2 energy" },
      { id: "mar", name: "March", description: "Month 3 energy" },
      { id: "apr", name: "April", description: "Month 4 energy" },
      { id: "may", name: "May", description: "Month 5 energy" },
      { id: "jun", name: "June", description: "Month 6 energy" },
      { id: "jul", name: "July", description: "Month 7 energy" },
      { id: "aug", name: "August", description: "Month 8 energy" },
      { id: "sep", name: "September", description: "Month 9 energy" },
      { id: "oct", name: "October", description: "Month 10 energy" },
      { id: "nov", name: "November", description: "Month 11 energy" },
      { id: "dec", name: "December", description: "Month 12 energy" }
    ]
  }
};

// Spread categories for organization
export const SPREAD_CATEGORIES = [
  {
    id: "quick",
    name: "Quick Insights",
    description: "Fast guidance when you need it",
    spreads: ["one-card-insight"]
  },
  {
    id: "three-card",
    name: "Three Card Spreads",
    description: "Classic trio readings",
    spreads: ["past-present-future", "mind-body-spirit", "situation-challenge-advice", "block-release-receive", "inner-child-spread"]
  },
  {
    id: "relationship",
    name: "Love & Connection",
    description: "Explore relationships",
    spreads: ["relationship-spread"]
  },
  {
    id: "major",
    name: "Major Life Questions",
    description: "Deep comprehensive readings",
    spreads: ["celtic-cross", "year-ahead-spread", "career-path-spread", "decision-spread"]
  },
  {
    id: "energy",
    name: "Energy Work",
    description: "Balance and healing",
    spreads: ["four-elements-spread", "shadow-work-spread"]
  }
];

export default SPREAD_DEFINITIONS;
