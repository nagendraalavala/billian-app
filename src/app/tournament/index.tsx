import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import type { Tournament } from '../../types';

const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: 't1',
    name: 'Weekend Warriors League',
    type: 'private_league',
    status: 'active',
    format: 'round_robin',
    participants: 8,
    maxParticipants: 16,
    topicCategory: 'technology',
    difficulty: 'medium',
    timeLimit: 300,
    rounds: 4,
    currentRound: 2,
    createdBy: 'user_2',
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 7 * 86400000).toISOString(),
  },
  {
    id: 't2',
    name: 'Business Debate Championship',
    type: 'open_weekly',
    status: 'upcoming',
    format: 'elimination',
    participants: 24,
    maxParticipants: 32,
    topicCategory: 'business',
    difficulty: 'tough',
    timeLimit: 600,
    rounds: 5,
    currentRound: 0,
    createdBy: 'system',
    startDate: new Date(Date.now() + 2 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 9 * 86400000).toISOString(),
  },
  {
    id: 't3',
    name: 'Innovation Thinkers Cup',
    type: 'topic_championship',
    status: 'active',
    format: 'elimination',
    participants: 16,
    maxParticipants: 16,
    topicCategory: 'technology',
    difficulty: 'medium',
    timeLimit: 300,
    rounds: 4,
    currentRound: 3,
    createdBy: 'system',
    startDate: new Date(Date.now() - 3 * 86400000).toISOString(),
    endDate: new Date(Date.now() + 4 * 86400000).toISOString(),
  },
];

type Tab = 'active' | 'upcoming' | 'completed';

export default function TournamentScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('active');

  const filtered = MOCK_TOURNAMENTS.filter((t) => t.status === activeTab);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Create League Button */}
        <Button
          title="Create Private League"
          onPress={() => router.push('/tournament/create')}
          variant="primary"
          size="large"
          icon={<Ionicons name="add-circle" size={20} color={Colors.text} />}
          style={styles.createBtn}
        />

        {/* Tabs */}
        <View style={styles.tabs}>
          {(['active', 'upcoming', 'completed'] as Tab[]).map((tab) => (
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

        {/* Tournament Cards */}
        {filtered.map((tournament) => (
          <Card
            key={tournament.id}
            style={styles.tournamentCard}
            onPress={() => router.push('/tournament/detail')}
          >
            <View style={styles.tournamentHeader}>
              <View style={styles.typeBadge}>
                <Text style={styles.typeText}>
                  {tournament.type.replace('_', ' ').toUpperCase()}
                </Text>
              </View>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor(tournament.status) }]} />
            </View>

            <Text style={styles.tournamentName}>{tournament.name}</Text>

            <View style={styles.tournamentMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="people" size={14} color={Colors.textSecondary} />
                <Text style={styles.metaText}>
                  {tournament.participants}/{tournament.maxParticipants}
                </Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="layers" size={14} color={Colors.textSecondary} />
                <Text style={styles.metaText}>
                  Round {tournament.currentRound}/{tournament.rounds}
                </Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="timer" size={14} color={Colors.textSecondary} />
                <Text style={styles.metaText}>{tournament.timeLimit / 60}min</Text>
              </View>
            </View>

            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${(tournament.currentRound / tournament.rounds) * 100}%` },
                ]}
              />
            </View>
          </Card>
        ))}

        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="trophy-outline" size={48} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No {activeTab} tournaments</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'active': return Colors.success;
    case 'upcoming': return Colors.warning;
    case 'completed': return Colors.textMuted;
    default: return Colors.textMuted;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  createBtn: {
    marginBottom: Spacing.lg,
    marginTop: Spacing.sm,
  },
  tabs: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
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
  tournamentCard: {
    marginBottom: Spacing.md,
  },
  tournamentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  typeBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  typeText: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  tournamentName: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  tournamentMeta: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.surface,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  empty: {
    alignItems: 'center',
    paddingTop: Spacing.xxl,
    gap: Spacing.md,
  },
  emptyText: {
    fontSize: FontSizes.lg,
    color: Colors.textMuted,
  },
});
