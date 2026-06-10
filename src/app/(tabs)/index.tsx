import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { useAppSelector } from '../../hooks/useAppStore';

export default function HomeScreen() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Greeting */}
        <View style={styles.greeting}>
          <View>
            <Text style={styles.hello}>Welcome back,</Text>
            <Text style={styles.name}>{user?.name || 'Debater'}</Text>
          </View>
          <View style={styles.streakBadge}>
            <Ionicons name="flame" size={18} color={Colors.warning} />
            <Text style={styles.streakText}>{user?.streakDays || 0}</Text>
          </View>
        </View>

        {/* Daily Challenge */}
        <Card style={styles.dailyCard} onPress={() => router.push('/debate/setup')}>
          <View style={styles.dailyHeader}>
            <Ionicons name="star" size={20} color={Colors.gold} />
            <Text style={styles.dailyLabel}>DAILY CHALLENGE</Text>
          </View>
          <Text style={styles.dailyTopic}>
            Should social media platforms be responsible for misinformation?
          </Text>
          <View style={styles.dailyMeta}>
            <Text style={styles.dailyParticipants}>1.2K debating now</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
          </View>
        </Card>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Start Debating</Text>
        <View style={styles.quickActions}>
          <ActionCard
            icon="chatbubbles"
            title="Solo Debate"
            subtitle="vs AI Opponent"
            color={Colors.primary}
            onPress={() => router.push('/debate/setup')}
          />
          <ActionCard
            icon="people"
            title="Friend Battle"
            subtitle="Live 1v1 Debate"
            color={Colors.secondary}
            onPress={() => router.push('/debate/friend-invite')}
          />
        </View>
        <View style={styles.quickActions}>
          <ActionCard
            icon="bulb"
            title="Innovation"
            subtitle="Solve Problems"
            color={Colors.accent}
            onPress={() => router.push('/innovation')}
          />
          <ActionCard
            icon="trophy"
            title="Tournament"
            subtitle="Compete & Win"
            color={Colors.warning}
            onPress={() => router.push('/tournament')}
          />
        </View>

        {/* Blitz Mode */}
        <Card style={styles.blitzCard} onPress={() => router.push('/debate/setup')}>
          <View style={styles.blitzContent}>
            <View style={styles.blitzIcon}>
              <Ionicons name="flash" size={28} color={Colors.warning} />
            </View>
            <View style={styles.blitzText}>
              <Text style={styles.blitzTitle}>Blitz Mode</Text>
              <Text style={styles.blitzSub}>30-second one-shot debate challenge</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
          </View>
        </Card>

        {/* Hot Topics */}
        <Text style={styles.sectionTitle}>Hot Topics</Text>
        {[
          { topic: 'AI will replace 50% of jobs by 2030', count: '3.4K' },
          { topic: 'Remote work is killing office culture', count: '2.1K' },
          { topic: 'Electric vehicles are overhyped', count: '1.8K' },
        ].map((item, idx) => (
          <Card key={idx} style={styles.hotTopicCard} onPress={() => router.push('/debate/setup')}>
            <View style={styles.hotTopicRow}>
              <View style={styles.fireIcon}>
                <Ionicons name="flame" size={16} color={Colors.secondary} />
              </View>
              <View style={styles.hotTopicText}>
                <Text style={styles.hotTopicTitle} numberOfLines={1}>{item.topic}</Text>
                <Text style={styles.hotTopicCount}>{item.count} debates today</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
            </View>
          </Card>
        ))}

        {/* Skill Summary */}
        <Text style={styles.sectionTitle}>Your Skills</Text>
        <Card style={styles.skillCard}>
          <View style={styles.skillRow}>
            {[
              { label: 'Logic', score: user?.skillScore.logic || 0, color: Colors.primary },
              { label: 'Clarity', score: user?.skillScore.communication || 0, color: Colors.accent },
              { label: 'Innovation', score: user?.skillScore.innovation || 0, color: Colors.warning },
              { label: 'Persuasion', score: user?.skillScore.persuasion || 0, color: Colors.secondary },
            ].map((skill) => (
              <View key={skill.label} style={styles.skillItem}>
                <View style={[styles.skillCircle, { borderColor: skill.color }]}>
                  <Text style={[styles.skillScore, { color: skill.color }]}>{skill.score}</Text>
                </View>
                <Text style={styles.skillLabel}>{skill.label}</Text>
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionCard({
  icon,
  title,
  subtitle,
  color,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.actionCard} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.actionIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={28} color={color} />
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSub}>{subtitle}</Text>
    </TouchableOpacity>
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
  greeting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  hello: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  name: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.text,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  streakText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.warning,
  },
  dailyCard: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
  },
  dailyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  dailyLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.gold,
    letterSpacing: 1,
  },
  dailyTopic: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 28,
    marginBottom: Spacing.sm,
  },
  dailyMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dailyParticipants: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  actionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  actionSub: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  blitzCard: {
    backgroundColor: Colors.surface,
    marginTop: Spacing.sm,
  },
  blitzContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  blitzIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.warning + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blitzText: {
    flex: 1,
  },
  blitzTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  blitzSub: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  hotTopicCard: {
    marginBottom: Spacing.sm,
  },
  hotTopicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  fireIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.secondary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hotTopicText: {
    flex: 1,
  },
  hotTopicTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text,
  },
  hotTopicCount: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  skillCard: {
    marginBottom: Spacing.lg,
  },
  skillRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  skillItem: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  skillCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skillScore: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },
  skillLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
