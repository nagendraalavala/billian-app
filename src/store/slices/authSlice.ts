import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, DebateTopic, DifficultyLevel, InputMode, AgeGroup } from '../../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  isLoading: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isOnboarded: false,
  isLoading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    setOnboarded(state, action: PayloadAction<boolean>) {
      state.isOnboarded = action.payload;
    },
    updateProfile(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    updateTopics(state, action: PayloadAction<DebateTopic[]>) {
      if (state.user) {
        state.user.preferredTopics = action.payload;
      }
    },
    updateDifficulty(state, action: PayloadAction<DifficultyLevel>) {
      if (state.user) {
        state.user.difficulty = action.payload;
      }
    },
    updateInputMode(state, action: PayloadAction<InputMode>) {
      if (state.user) {
        state.user.inputMode = action.payload;
      }
    },
    updateAgeGroup(state, action: PayloadAction<AgeGroup>) {
      if (state.user) {
        state.user.ageGroup = action.payload;
      }
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.isOnboarded = false;
    },
  },
});

export const {
  setUser,
  setOnboarded,
  updateProfile,
  updateTopics,
  updateDifficulty,
  updateInputMode,
  updateAgeGroup,
  setLoading,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
