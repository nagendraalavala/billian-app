import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';

const MOCK_BRACKET = [
  { round: 1, matches: [
    { player1: 'You', player2: 'LogicKing', score1: 82, score2: 75, winner: 'You' },
    { player1: 'DebateMaster', player2: 'ThinkFast', score1: 88, score2: 70, winner: 'DebateMaster' },
    { player1: 'WordSmith', player2: 'MindChamp', score1: 65, score2: 78, winner: 'MindChamp' },
    { player1: 'ReasonKnight', player2: 'IdeaForge', score1: 90, score2: 72, winner: 'ReasonKnight' },
  ]},
  { round: 2, matches: [
    { player1: 'You', player2: 'DebateMaster', score1: null, score2: null, winner: null },
    { player1: 'MindChamp', player2: 'ReasonKnight', score1: null, score2: null, winner: null },
  ]},
];

export default function TournamentDetailScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Tournament Info */}
        <Card style={styles.infoCard}>
          <Text style={styles.tournamentName}>Weekend Warriors League</Text>
          <View style={styles.infoRow}>
            <InfoItem icon="people" label="8 Players" />
            <InfoItem icon="layers" label="Round 2/4" />
            <InfoItem icon="timer" label="5 min" />
          </View>
          <View style={styles.infoRow}>
            <InfoItem icon="calendar" label="Ends in 5 days" />
            <InfoItem icon="trophy" label="Elimination" />
            <InfoItem icon="school" label="Medium" />
          </View>
        </Card>

        {/* Your Next Match */}
        <Text style={styles.sectionTitle}>Your Next Match</Text>
        <Card style={styles.matchCard}>
          <View style={styles.matchRow}>
            <View style={styles.matchPlayer}>
              <View style={[styles.matchAvatar, { backgroundColor: Colors.primary + '30' }]}>
                <Text style={styles.matchAvatarText}>Y</Text>
              </View>
              <Text style={styles.matchPlayerName}>You</Text>
              <Text style={styles.matchElo}>Elo 1200</Text>
            </View>
            <View style={styles.vsContainer}>
              <Text style={styles.vsText}>VS</Text>
            </View>
            <View style={styles.matchPlayer}>
              <View style={[styles.matchAvatar, { backgroundColor: Colors.secondary + '30' }]}>
                <Text style={styles.matchAvatarText}>D</Text>
              </View>
              <Text style={styles.matchPlayerName}>DebateMaster</Text>
              <Text style={styles.matchElo}>Elo 2100</Text>
            </View>
          </View>
          <Text style={styles.matchDeadline}>
            Complete within 48 hours · Deadline: Tomorrow 11:59 PM
          </Text>
          <Button title="Start Match" onPress={() => {}} size="large" style={styles.matchBtn} />
        </Card>

        {/* Bracket */}
        <Text style={styles.sectionTitle}>Tournament Bracket</Text>
        {MOCK_BRACKET.map((round) => (
          <View key={round.round}>
            <Text style={styles.roundLabel}>Round {round.round}</Text>
            {round.matches.map((match, idx) => (
              <Card key={idx} style={styles.bracketCard}>
                <View style={styles.bracketRow}>
                  <Text style={[
                    styles.bracketPlayer,
                    match.winner === match.player1 && styles.bracketWinner,
                  ]}>
                    {match.player1}
                  </Text>
                  <Text style={styles.bracketScore}>
                    {match.score1 != null ? match.score1 : '-'}
                  </Text>
                </View>
                <View style={styles.bracketDivider} />
                <View style={styles.bracketRow}>
                  <Text style={[
                    styles.bracketPlayer,
                    match.winner === match.player2 && styles.bracketWinner,
                  ]}>
                    {match.player2}
                  </Text>
                  <Text style={styles.bracketScore}>
                    {match.score2 != null ? match.score2 : '-'}
                  </Text>
                </View>
              </Card>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoItem({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.infoItem}>
      <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={16} color={Colors.textSecondary} />
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
  );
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
  infoCard: {
    marginTop: Spacing.sm,
  },
  tournamentName: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  matchCard: {
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  matchPlayer: {
    alignItems: 'center',
    flex: 1,
  },
  matchAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  matchAvatarText: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    color: Colors.text,
  },
  matchPlayerName: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  matchElo: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  vsContainer: {
    width: 40,
    alignItems: 'center',
  },
  vsText: {
    fontSize: FontSizes.lg,
    fontWeight: '900',
    color: Colors.textMuted,
  },
  matchDeadline: {
    fontSize: FontSizes.sm,
    color: Colors.warning,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  matchBtn: {
    width: '100%',
  },
  roundLabel: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  bracketCard: {
    marginBottom: Spacing.sm,
    padding: Spacing.sm,
  },
  bracketRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  bracketDivider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  bracketPlayer: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  bracketWinner: {
    color: Colors.success,
    fontWeight: '700',
  },
  bracketScore: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.text,
  },
});
