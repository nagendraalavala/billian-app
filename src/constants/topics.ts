import { DebateTopic, AIPersona, InnovationChallengeType } from '../types';

export const DEBATE_TOPICS: { id: DebateTopic; label: string; icon: string }[] = [
  { id: 'love_relationships', label: 'Love & Relationships', icon: 'heart' },
  { id: 'sports', label: 'Sports', icon: 'basketball' },
  { id: 'politics', label: 'Politics', icon: 'podium' },
  { id: 'education', label: 'Education', icon: 'school' },
  { id: 'country_life', label: 'Country Life & Standards', icon: 'earth' },
  { id: 'business', label: 'Business', icon: 'briefcase' },
  { id: 'technology', label: 'Technology', icon: 'hardware-chip' },
  { id: 'environment', label: 'Environment', icon: 'leaf' },
  { id: 'entertainment', label: 'Entertainment', icon: 'film' },
  { id: 'health_lifestyle', label: 'Health & Lifestyle', icon: 'fitness' },
  { id: 'philosophy', label: 'Philosophy', icon: 'bulb' },
  { id: 'finance', label: 'Finance', icon: 'cash' },
];

export const AI_PERSONAS: { id: AIPersona; label: string; description: string; icon: string }[] = [
  {
    id: 'aggressive_lawyer',
    label: 'Aggressive Lawyer',
    description: 'Challenges every word, looks for logical gaps',
    icon: 'hammer',
  },
  {
    id: 'calm_professor',
    label: 'Calm Professor',
    description: 'Methodical, fact-based, cites evidence',
    icon: 'glasses',
  },
  {
    id: 'sarcastic_critic',
    label: 'Sarcastic Critic',
    description: 'Witty pushback, questions assumptions',
    icon: 'happy',
  },
  {
    id: 'friendly_coach',
    label: 'Friendly Coach',
    description: 'Supportive but honest, guides toward stronger arguments',
    icon: 'people',
  },
  {
    id: 'devils_advocate',
    label: "Devil's Advocate",
    description: 'Takes extreme opposite position regardless',
    icon: 'flame',
  },
  {
    id: 'business_executive',
    label: 'Business Executive',
    description: 'ROI focused, challenges on feasibility',
    icon: 'trending-up',
  },
];

export const SESSION_TIMES = [
  { value: 60, label: '1 min', description: 'Quick challenge' },
  { value: 120, label: '2 min', description: 'Competitive' },
  { value: 300, label: '5 min', description: 'Standard' },
  { value: 600, label: '10 min', description: 'Deep debate' },
  { value: 900, label: '15 min', description: 'Exploration' },
];

export const INNOVATION_CHALLENGES: { id: InnovationChallengeType; label: string; description: string }[] = [
  { id: 'find_problem', label: 'Find the Problem', description: 'Identify drawbacks in an industry' },
  { id: 'suggest_solution', label: 'Suggest the Solution', description: 'Propose an innovative fix' },
  { id: 'defend_idea', label: 'Defend Your Idea', description: 'AI challenges your solution' },
  { id: 'compare_solutions', label: 'Compare Solutions', description: 'Evaluate competing approaches' },
  { id: 'predict_future', label: 'Predict the Future', description: '20-year industry outlook' },
  { id: 'pitch_mode', label: 'Pitch Mode (Shark Tank)', description: 'Pitch to AI investor panel' },
];

export const INNOVATION_INDUSTRIES = [
  'Automobile',
  'Aviation',
  'Healthcare',
  'Banking',
  'Education',
  'Retail',
  'Agriculture',
  'Technology',
  'Energy',
  'Real Estate',
];
