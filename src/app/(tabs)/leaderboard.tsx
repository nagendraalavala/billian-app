import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import type { LeaderboardEntry } from '../../types';

const MOCK_LEADERBOARD: LeaderboardEntry[] = Array.from({ length: 20 }, (_, i) => ({
  rank: i + 1,
  userId: `user_${i + 1}`,
  userName: [
    'DebateMaster', 'LogicKing', 'ArgumentPro', 'RhetoricWiz', 'CriticalMind',
    'PersuasionGuru', 'TruthSeeker', 'ThinkFast', 'WordSmith', 'MindChamp',
    'BrainStorm', 'IdeaForge', 'ReasonKnight', 'LogicLion', 'DebateNinja',
    'ThoughtLeader', 'InsightPro', 'VisionaryX', 'StrategyAce', 'WitMaster',
  ][i],
  points: Math.max(0, 10000 - i * 420 + Math.floor(Math.random() * 100)),
  wins: Math.max(0, 150 - i * 7),
  eloRating: Math.max(800, 2200 - i * 60),
}));

type Tab = 'global' | 'friends' | 'topic';

export default function LeaderboardScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('global');

  const renderItem = ({ item }: { item: LeaderboardEntry }) => {
    const isTop3 = item.rank <= 3;
    const medalColor = item.rank === 1 ? Colors.gold : item.rank === 2 ? Colors.silver : Colors.bronze;

    return (
      <Card style={isTop3 ? [styles.entry, styles.topEntry] : styles.entry}>
        <View style={styles.entryRow}>
          <View style={[styles.rankBadge, isTop3 && { backgroundColor: medalColor + '20' }]}>
            {isTop3 ? (
              <Ionicons name="medal" size={20} color={medalColor} />
            ) : (
              <Text style={styles.rankText}>{item.rank}</Text>
            )}
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.userName.charAt(0)}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.username}>{item.userName}</Text>
            <Text style={styles.stats}>{item.wins} wins · Elo {item.eloRating}</Text>
          </View>
          <Text style={[styles.points, isTop3 && { color: medalColor }]}>
            {item.points.toLocaleString()}
          </Text>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.tabs}>
        {(['global', 'friends', 'topic'] as Tab[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={MOCK_LEADERBOARD}
        renderItem={renderItem}
        keyExtractor={(item) => item.userId}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    backgroundColor: Colors.card,
  },
  tabActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.text,
  },
  list: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  entry: {
    marginBottom: Spacing.sm,
  },
  topEntry: {
    borderWidth: 1,
    borderColor: Colors.gold + '40',
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  rankBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  rankText: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.primary,
  },
  info: {
    flex: 1,
  },
  username: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  stats: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  points: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.accent,
  },
});
