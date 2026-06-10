import React from 'react';
import { View, Text, StyleSheet, ScrollView, Share } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppStore';
import { clearSession } from '../../store/slices/debateSlice';

export default function DebateResultScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const session = useAppSelector((state) => state.debate.currentSession);
  const result = session?.result;

  if (!result) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Evaluating debate...</Text>
      </View>
    );
  }

  const userScore = result.scores.find((s) => s.userId === 'user_1');
  const won = result.winnerId === 'user_1';

  const handleShare = async () => {
    try {
      await Share.share({
        message: `I just ${won ? 'won' : 'debated'} on Billian! Topic: "${session?.topic}" — Score: ${userScore?.total}/100. Challenge me on Billian! 🎯`,
      });
    } catch {
      // Share cancelled
    }
  };

  const handleDone = () => {
    dispatch(clearSession());
    router.replace('/(tabs)');
  };

  const handleRematch = () => {
    dispatch(clearSession());
    router.replace('/debate/setup');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Result Banner */}
        <View style={[styles.banner, { backgroundColor: won ? Colors.success + '15' : Colors.error + '15' }]}>
          <Ionicons
            name={won ? 'trophy' : 'ribbon'}
            size={64}
            color={won ? Colors.gold : Colors.silver}
          />
          <Text style={[styles.resultTitle, { color: won ? Colors.success : Colors.error }]}>
            {won ? 'VICTORY!' : 'DEFEATED'}
          </Text>
          <Text style={styles.resultSub}>
            {won ? 'Your arguments convinced the AI judge' : 'Better luck next time — keep practicing!'}
          </Text>
        </View>

        {/* Score Card */}
        <Text style={styles.sectionTitle}>Your Performance</Text>
        <Card>
          <View style={styles.totalScoreRow}>
            <Text style={styles.totalScoreLabel}>Total Score</Text>
            <Text style={styles.totalScore}>{userScore?.total || 0}/100</Text>
          </View>

          {userScore && (
            <View style={styles.scoreBreakdown}>
              <ScoreBar label="Logic" value={userScore.logic} weight="25%" />
              <ScoreBar label="Evidence" value={userScore.evidence} weight="20%" />
              <ScoreBar label="Counter-Arguing" value={userScore.counterArguing} weight="25%" />
              <ScoreBar label="Clarity" value={userScore.clarity} weight="15%" />
              <ScoreBar label="Consistency" value={userScore.consistency} weight="15%" />
            </View>
          )}
        </Card>

        {/* Feedback */}
        <Text style={styles.sectionTitle}>AI Judge Feedback</Text>
        <Card>
          <Text style={styles.feedback}>{result.feedback}</Text>
        </Card>

        {/* Improvement Tips */}
        {result.improvementTips.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>How to Improve</Text>
            <Card>
              {result.improvementTips.map((tip, idx) => (
                <View key={idx} style={styles.tipRow}>
                  <Ionicons name="arrow-forward-circle" size={18} color={Colors.accent} />
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </Card>
          </>
        )}

        {/* Strongest Argument */}
        {result.strongestArgument && (
          <>
            <Text style={styles.sectionTitle}>Strongest Argument</Text>
            <Card style={styles.highlightCard}>
              <Ionicons name="star" size={18} color={Colors.gold} />
              <Text style={styles.highlightText} numberOfLines={4}>
                {result.strongestArgument}
              </Text>
            </Card>
          </>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          <Button title="Share Result" onPress={handleShare} variant="outline" size="large"
            icon={<Ionicons name="share-social" size={20} color={Colors.primary} />}
          />
          <Button title="Rematch" onPress={handleRematch} variant="secondary" size="large"
            icon={<Ionicons name="refresh" size={20} color={Colors.text} />}
          />
          <Button title="Done" onPress={handleDone} variant="primary" size="large" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ScoreBar({ label, value, weight }: { label: string; value: number; weight: string }) {
  const color = value >= 80 ? Colors.success : value >= 60 ? Colors.warning : Colors.error;
  return (
    <View style={styles.scoreRow}>
      <View style={styles.scoreLabelRow}>
        <Text style={styles.scoreLabel}>{label}</Text>
        <Text style={styles.scoreWeight}>{weight}</Text>
      </View>
      <View style={styles.scoreBarBg}>
        <View style={[styles.scoreBarFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.scoreValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: FontSizes.lg,
    color: Colors.textSecondary,
  },
  scroll: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  banner: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  resultTitle: {
    fontSize: FontSizes.xxxl,
    fontWeight: '900',
    marginTop: Spacing.md,
  },
  resultSub: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  totalScoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  totalScoreLabel: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  totalScore: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.accent,
  },
  scoreBreakdown: {
    gap: Spacing.md,
  },
  scoreRow: {
    gap: 4,
  },
  scoreLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scoreLabel: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    fontWeight: '500',
  },
  scoreWeight: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
  },
  scoreBarBg: {
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  scoreValue: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    textAlign: 'right',
  },
  feedback: {
    fontSize: FontSizes.lg,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  tipText: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.text,
    lineHeight: 22,
  },
  highlightCard: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-start',
    backgroundColor: Colors.gold + '10',
    borderWidth: 1,
    borderColor: Colors.gold + '30',
  },
  highlightText: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  actions: {
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
});
