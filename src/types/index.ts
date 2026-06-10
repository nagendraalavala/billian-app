export interface User {
  id: string;
  name: string;
  email: string;
  profilePicture?: string;
  ageGroup: AgeGroup;
  preferredTopics: DebateTopic[];
  difficulty: DifficultyLevel;
  inputMode: InputMode;
  eloRating: number;
  skillScore: SkillScore;
  streakDays: number;
  totalPoints: number;
  badges: Badge[];
  createdAt: string;
}

export type AgeGroup = 'kids' | 'teens' | 'adults' | 'professionals';

export type DifficultyLevel = 'easy' | 'medium' | 'tough';

export type InputMode = 'text' | 'voice' | 'both';

export type DebateTopic =
  | 'love_relationships'
  | 'sports'
  | 'politics'
  | 'education'
  | 'country_life'
  | 'business'
  | 'technology'
  | 'environment'
  | 'entertainment'
  | 'health_lifestyle'
  | 'philosophy'
  | 'finance';

export interface SkillScore {
  overall: number;
  communication: number;
  logic: number;
  innovation: number;
  persuasion: number;
}

export type AIPersona =
  | 'aggressive_lawyer'
  | 'calm_professor'
  | 'sarcastic_critic'
  | 'friendly_coach'
  | 'devils_advocate'
  | 'business_executive';

export interface DebateSession {
  id: string;
  mode: DebateMode;
  topic: string;
  topicCategory: DebateTopic;
  difficulty: DifficultyLevel;
  aiPersona?: AIPersona;
  timeLimit: number; // seconds
  status: DebateStatus;
  messages: DebateMessage[];
  startedAt?: string;
  endedAt?: string;
  result?: DebateResult;
}

export type DebateMode = 'solo' | 'friend' | 'tournament' | 'innovation' | 'blitz';

export type DebateStatus = 'waiting' | 'active' | 'judging' | 'completed';

export interface DebateMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isAI: boolean;
  score?: ArgumentScore;
}

export interface ArgumentScore {
  logic: number;
  evidence: number;
  clarity: number;
  persuasion: number;
  overall: number;
}

export interface DebateResult {
  winnerId: string;
  winnerName: string;
  scores: {
    userId: string;
    userName: string;
    logic: number;
    evidence: number;
    counterArguing: number;
    clarity: number;
    consistency: number;
    total: number;
  }[];
  feedback: string;
  improvementTips: string[];
  strongestArgument?: string;
  weakestMoment?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface Tournament {
  id: string;
  name: string;
  type: TournamentType;
  status: 'upcoming' | 'active' | 'completed';
  format: 'round_robin' | 'elimination';
  participants: number;
  maxParticipants: number;
  topicCategory: DebateTopic;
  difficulty: DifficultyLevel;
  timeLimit: number;
  rounds: number;
  currentRound: number;
  createdBy: string;
  startDate: string;
  endDate: string;
}

export type TournamentType = 'private_league' | 'school' | 'corporate' | 'open_weekly' | 'topic_championship';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  profilePicture?: string;
  points: number;
  wins: number;
  eloRating: number;
}

export interface InnovationChallenge {
  id: string;
  type: InnovationChallengeType;
  industry: string;
  prompt: string;
  timeLimit: number;
}

export type InnovationChallengeType =
  | 'find_problem'
  | 'suggest_solution'
  | 'defend_idea'
  | 'compare_solutions'
  | 'predict_future'
  | 'pitch_mode';

export interface DailyChallenge {
  id: string;
  topic: string;
  category: DebateTopic;
  expiresAt: string;
  participantCount: number;
}

export interface FriendInvite {
  id: string;
  fromUserId: string;
  fromUserName: string;
  topic: string;
  difficulty: DifficultyLevel;
  timeLimit: number;
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  expiresAt: string;
}
