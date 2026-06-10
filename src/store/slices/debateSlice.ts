import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  DebateSession,
  DebateMessage,
  DebateResult,
  DebateStatus,
  AIPersona,
  DifficultyLevel,
  DebateTopic,
  DebateMode,
} from '../../types';

interface DebateState {
  currentSession: DebateSession | null;
  debateHistory: DebateSession[];
  isLoading: boolean;
  remainingTime: number;
  hintsUsed: number;
  maxHints: number;
}

const initialState: DebateState = {
  currentSession: null,
  debateHistory: [],
  isLoading: false,
  remainingTime: 0,
  hintsUsed: 0,
  maxHints: 1,
};

const debateSlice = createSlice({
  name: 'debate',
  initialState,
  reducers: {
    startSession(
      state,
      action: PayloadAction<{
        id: string;
        mode: DebateMode;
        topic: string;
        topicCategory: DebateTopic;
        difficulty: DifficultyLevel;
        aiPersona?: AIPersona;
        timeLimit: number;
      }>
    ) {
      state.currentSession = {
        ...action.payload,
        status: 'active',
        messages: [],
        startedAt: new Date().toISOString(),
      };
      state.remainingTime = action.payload.timeLimit;
      state.hintsUsed = 0;
    },
    addMessage(state, action: PayloadAction<DebateMessage>) {
      if (state.currentSession) {
        state.currentSession.messages.push(action.payload);
      }
    },
    updateStatus(state, action: PayloadAction<DebateStatus>) {
      if (state.currentSession) {
        state.currentSession.status = action.payload;
      }
    },
    setResult(state, action: PayloadAction<DebateResult>) {
      if (state.currentSession) {
        state.currentSession.result = action.payload;
        state.currentSession.status = 'completed';
        state.currentSession.endedAt = new Date().toISOString();
        state.debateHistory.unshift({ ...state.currentSession });
      }
    },
    updateTimer(state, action: PayloadAction<number>) {
      state.remainingTime = action.payload;
    },
    useHint(state) {
      state.hintsUsed += 1;
    },
    endSession(state) {
      if (state.currentSession) {
        state.currentSession.status = 'judging';
      }
    },
    clearSession(state) {
      state.currentSession = null;
      state.remainingTime = 0;
      state.hintsUsed = 0;
    },
    setDebateLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setDebateHistory(state, action: PayloadAction<DebateSession[]>) {
      state.debateHistory = action.payload;
    },
  },
});

export const {
  startSession,
  addMessage,
  updateStatus,
  setResult,
  updateTimer,
  useHint,
  endSession,
  clearSession,
  setDebateLoading,
  setDebateHistory,
} = debateSlice.actions;

export default debateSlice.reducer;
