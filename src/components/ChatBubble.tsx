import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSizes, BorderRadius, Spacing } from '../constants/theme';

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  senderName: string;
  timestamp: string;
  score?: { overall: number };
}

export function ChatBubble({ message, isUser, senderName, timestamp, score }: ChatBubbleProps) {
  return (
    <View style={[styles.container, isUser ? styles.userContainer : styles.aiContainer]}>
      <Text style={styles.sender}>{senderName}</Text>
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}>
        <Text style={[styles.message, isUser ? styles.userMessage : styles.aiMessage]}>
          {message}
        </Text>
      </View>
      <View style={styles.meta}>
        <Text style={styles.time}>
          {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
        {score != null && (
          <Text style={styles.score}>Score: {score.overall}/100</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.xs,
    maxWidth: '80%',
  },
  userContainer: {
    alignSelf: 'flex-end',
  },
  aiContainer: {
    alignSelf: 'flex-start',
  },
  sender: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginBottom: 2,
    marginHorizontal: Spacing.sm,
  },
  bubble: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  userBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: Colors.surface,
    borderBottomLeftRadius: 4,
  },
  message: {
    fontSize: FontSizes.lg,
    lineHeight: 22,
  },
  userMessage: {
    color: Colors.text,
  },
  aiMessage: {
    color: Colors.textSecondary,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
    marginHorizontal: Spacing.sm,
  },
  time: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
  },
  score: {
    fontSize: FontSizes.xs,
    color: Colors.accent,
    fontWeight: '600',
  },
});
