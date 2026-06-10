import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { useAppSelector } from '../../hooks/useAppStore';
import type { DebateSession } from '../../types';

const MOCK_HISTORY: DebateSession[] = [
  {
    id: '1',
    mode: 'solo',
    topic: 'AI will replace most creative jobs within 10 years',
    topicCategory: 'technology',
    difficulty: 'medium',
    aiPersona: 'calm_professor',
    timeLimit: 300,
    status: 'completed',
    messages: [],
    startedAt: new Date(Date.now() - 3600000).toISOString(),
    endedAt: new Date(Date.now() - 3300000).toISOString(),
    result: {
      winnerId: 'user_1',
      winnerName: 'You',
      scores: [{ userId: 'user_1', userName: 'You', logic: 82, evidence: 75, counterArguing: 88, clarity: 90, consistency: 85, total: 84 }],
      feedback: 'Strong logical foundation with compelling counter-arguments.',
      improvementTips: ['Use more specific data points'],
    },
  },
  {
    id: '2',
    mode: 'friend',
    topic: 'Remote work is better than office work for productivity',
    topicCategory: 'business',
    difficulty: 'tough',
    timeLimit: 600,
    status: 'completed',
    messages: [],
    startedAt: new Date(Date.now() - 86400000).toISOString(),
    endedAt: new Date(Date.now() - 85800000).toISOString(),
    result: {
      winnerId: 'friend_1',
      winnerName: 'LogicKing',
      scores: [
        { userId: 'user_1', userName: 'You', logic: 70, evidence: 65, counterArguing: 60, clarity: 78, consistency: 72, total: 69 },
        { userId: 'friend_1', userName: 'LogicKing', logic: 85, evidence: 80, counterArguing: 82, clarity: 88, consistency: 90, total: 85 },
      ],
      feedback: 'Well-structured but lacked concrete evidence to support claims.',
      improvementTips: ['Prepare counter-arguments in advance', 'Use statistics'],
    },
  },
  {
    id: '3',
    mode: 'solo',
    topic: 'Social media does more harm than good to society',
    topicCategory: 'technology',
    difficulty: 'easy',
    aiPersona: 'friendly_coach',
    timeLimit: 300,
    status: 'completed',
    messages: [],
    startedAt: new Date(Date.now() - 172800000).toISOString(),
    endedAt: new Date(Date.now() - 172500000).toISOString(),
    result: {
      winnerId: 'user_1',
      winnerName: 'You',
      scores: [{ userId: 'user_1', userName: 'You', logic: 90, evidence: 88, counterArguing: 92, clarity: 95, consistency: 91, total: 91 }],
      feedback: 'Excellent performance across all criteria!',
      improvementTips: [],
    },
  },
];

export default function HistoryScreen() {
  const debateHistory = useAppSelector((state) => state.debate.debateHistory);
  const data = debateHistory.length > 0 ? debateHistory : MOCK_HISTORY;

  const renderItem = ({ item }: { item: DebateSession }) => {
    const won = item.result?.winnerId === 'user_1';
    const score = item.result?.scores.find((s) => s.userId === 'user_1')?.total || 0;

    return (
      <Card style={styles.historyCard}>
        <View style={styles.headerRow}>
          <View style={[styles.modeBadge, { backgroundColor: getModeColor(item.mode) + '20' }]}>
            <Ionicons
              name={getModeIcon(item.mode) as keyof typeof Ionicons.glyphMap}
              size={14}
              color={getModeColor(item.mode)}
            />
            <Text style={[styles.modeText, { color: getModeColor(item.mode) }]}>
              {item.mode.charAt(0).toUpperCase() + item.mode.slice(1)}
            </Text>
          </View>
          <View style={[styles.resultBadge, { backgroundColor: won ? Colors.success + '20' : Colors.error + '20' }]}>
            <Text style={[styles.resultText, { color: won ? Colors.success : Colors.error }]}>
              {won ? 'WON' : 'LOST'}
            </Text>
          </View>
        </View>

        <Text style={styles.topic} numberOfLines={2}>{item.topic}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.meta}>
            {item.difficulty.charAt(0).toUpperCase() + item.difficulty.slice(1)} · {Math.floor(item.timeLimit / 60)}min
          </Text>
          <Text style={styles.score}>Score: {score}/100</Text>
        </View>

        <Text style={styles.date}>
          {new Date(item.startedAt || '').toLocaleDateString(undefined, {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })}
        </Text>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={64} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No debates yet</Text>
            <Text style={styles.emptyText}>Start your first debate to see your history here</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

function getModeColor(mode: string): string {
  switch (mode) {
    case 'solo': return Colors.primary;
    case 'friend': return Colors.secondary;
    case 'tournament': return Colors.warning;
    case 'innovation': return Colors.accent;
    default: return Colors.primary;
  }
}

function getModeIcon(mode: string): string {
  switch (mode) {
    case 'solo': return 'chatbubble';
    case 'friend': return 'people';
    case 'tournament': return 'trophy';
    case 'innovation': return 'bulb';
    default: return 'chatbubble';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  historyCard: {
    marginBottom: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  modeText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  resultBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  resultText: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  topic: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  meta: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  score: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.accent,
  },
  date: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 120,
  },
  emptyTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.md,
  },
  emptyText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
});
