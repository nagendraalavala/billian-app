const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.billian.app';

interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  token?: string;
}

async function request<T>(endpoint: string, options: RequestOptions): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: options.method,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const api = {
  auth: {
    loginWithGoogle: (idToken: string) =>
      request<{ token: string; user: unknown }>('/auth/google', {
        method: 'POST',
        body: { idToken },
      }),
    loginWithApple: (identityToken: string) =>
      request<{ token: string; user: unknown }>('/auth/apple', {
        method: 'POST',
        body: { identityToken },
      }),
  },
  debates: {
    start: (params: { topic: string; difficulty: string; timeLimit: number; persona?: string }, token: string) =>
      request<{ sessionId: string; scenario: string }>('/debates/start', {
        method: 'POST',
        body: params,
        token,
      }),
    sendMessage: (sessionId: string, message: string, token: string) =>
      request<{ response: string; scores?: unknown }>(`/debates/${sessionId}/message`, {
        method: 'POST',
        body: { message },
        token,
      }),
    judge: (sessionId: string, token: string) =>
      request<unknown>(`/debates/${sessionId}/judge`, {
        method: 'POST',
        token,
      }),
    getHint: (sessionId: string, token: string) =>
      request<{ hint: string }>(`/debates/${sessionId}/hint`, {
        method: 'GET',
        token,
      }),
    getHistory: (token: string) =>
      request<unknown[]>('/debates/history', { method: 'GET', token }),
  },
  friends: {
    invite: (params: { friendId: string; topic: string; timeLimit: number }, token: string) =>
      request<{ inviteId: string }>('/friends/invite', {
        method: 'POST',
        body: params,
        token,
      }),
    search: (query: string, token: string) =>
      request<unknown[]>(`/friends/search?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        token,
      }),
  },
  leaderboard: {
    getGlobal: (token: string) =>
      request<unknown[]>('/leaderboard/global', { method: 'GET', token }),
    getFriends: (token: string) =>
      request<unknown[]>('/leaderboard/friends', { method: 'GET', token }),
    getByTopic: (topic: string, token: string) =>
      request<unknown[]>(`/leaderboard/topic/${topic}`, { method: 'GET', token }),
  },
  tournaments: {
    list: (token: string) =>
      request<unknown[]>('/tournaments', { method: 'GET', token }),
    create: (params: unknown, token: string) =>
      request<unknown>('/tournaments', { method: 'POST', body: params, token }),
    join: (tournamentId: string, token: string) =>
      request<unknown>(`/tournaments/${tournamentId}/join`, { method: 'POST', token }),
  },
  profile: {
    get: (token: string) =>
      request<unknown>('/profile', { method: 'GET', token }),
    update: (data: unknown, token: string) =>
      request<unknown>('/profile', { method: 'PUT', body: data, token }),
  },
};
