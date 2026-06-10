import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { store } from '../store';
import { Colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.text,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: Colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="debate/setup"
          options={{ title: 'Debate Setup', presentation: 'modal' }}
        />
        <Stack.Screen
          name="debate/session"
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen name="debate/result" options={{ title: 'Results', headerBackVisible: false }} />
        <Stack.Screen
          name="debate/friend-invite"
          options={{ title: 'Challenge a Friend', presentation: 'modal' }}
        />
        <Stack.Screen
          name="innovation/index"
          options={{ title: 'Innovation Mode' }}
        />
        <Stack.Screen
          name="innovation/challenge"
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="tournament/index"
          options={{ title: 'Tournaments' }}
        />
        <Stack.Screen
          name="tournament/detail"
          options={{ title: 'Tournament' }}
        />
        <Stack.Screen
          name="tournament/create"
          options={{ title: 'Create League', presentation: 'modal' }}
        />
      </Stack>
    </Provider>
  );
}
