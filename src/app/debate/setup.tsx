import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { AI_PERSONAS, SESSION_TIMES, DEBATE_TOPICS } from '../../constants/topics';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { startSession } from '../../store/slices/debateSlice';
import type { AIPersona, DifficultyLevel, DebateTopic } from '../../types';

export default function DebateSetupScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const [selectedTopic, setSelectedTopic] = useState<DebateTopic | null>(null);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(user?.difficulty || 'medium');
  const [persona, setPersona] = useState<AIPersona>('calm_professor');
  const [timeLimit, setTimeLimit] = useState(300);
  const [showBriefing, setShowBriefing] = useState(true);

  const handleStart = () => {
    const topic = selectedTopic
      ? DEBATE_TOPICS.find((t) => t.id === selectedTopic)?.label || 'General Debate'
      : 'Should AI be regulated by governments?';

    dispatch(
      startSession({
        id: `debate_${Date.now()}`,
        mode: 'solo',
        topic,
        topicCategory: selectedTopic || 'technology',
        difficulty,
        aiPersona: persona,
        timeLimit,
      })
    );
    router.push('/debate/session');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Topic Selection */}
        <Text style={styles.sectionTitle}>Choose Topic</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.topicScroll}>
          <View style={styles.topicRow}>
            {DEBATE_TOPICS.map((topic) => (
              <TouchableOpacity
                key={topic.id}
                style={[styles.topicCard, selectedTopic === topic.id && styles.topicCardActive]}
                onPress={() => setSelectedTopic(topic.id)}
              >
                <Ionicons
                  name={topic.icon as keyof typeof Ionicons.glyphMap}
                  size={24}
                  color={selectedTopic === topic.id ? Colors.text : Colors.textSecondary}
                />
                <Text style={[styles.topicLabel, selectedTopic === topic.id && styles.topicLabelActive]}>
                  {topic.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Difficulty */}
        <Text style={styles.sectionTitle}>Difficulty</Text>
        <View style={styles.diffRow}>
          {(['easy', 'medium', 'tough'] as DifficultyLevel[]).map((d) => (
            <TouchableOpacity
              key={d}
              style={[styles.diffCard, difficulty === d && styles.diffCardActive]}
              onPress={() => setDifficulty(d)}
            >
              <Text style={[styles.diffLabel, difficulty === d && styles.diffLabelActive]}>
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* AI Persona */}
        <Text style={styles.sectionTitle}>AI Opponent</Text>
        <View style={styles.personaGrid}>
          {AI_PERSONAS.map((p) => (
            <Card
              key={p.id}
              style={persona === p.id ? [styles.personaCard, styles.personaCardActive] : styles.personaCard}
              onPress={() => setPersona(p.id)}
            >
              <Ionicons
                name={p.icon as keyof typeof Ionicons.glyphMap}
                size={24}
                color={persona === p.id ? Colors.primary : Colors.textSecondary}
              />
              <Text style={[styles.personaName, persona === p.id && styles.personaNameActive]}>
                {p.label}
              </Text>
              <Text style={styles.personaDesc} numberOfLines={2}>{p.description}</Text>
            </Card>
          ))}
        </View>

        {/* Time Limit */}
        <Text style={styles.sectionTitle}>Session Time</Text>
        <View style={styles.timeRow}>
          {SESSION_TIMES.map((t) => (
            <TouchableOpacity
              key={t.value}
              style={[styles.timeCard, timeLimit === t.value && styles.timeCardActive]}
              onPress={() => setTimeLimit(t.value)}
            >
              <Text style={[styles.timeValue, timeLimit === t.value && styles.timeValueActive]}>
                {t.label}
              </Text>
              <Text style={styles.timeDesc}>{t.description}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Pre-Debate Briefing Toggle */}
        <Card style={styles.briefingCard}>
          <View style={styles.briefingRow}>
            <View style={styles.briefingInfo}>
              <Text style={styles.briefingTitle}>Pre-Debate Briefing</Text>
              <Text style={styles.briefingDesc}>90-second overview of both sides</Text>
            </View>
            <TouchableOpacity
              style={[styles.toggle, showBriefing && styles.toggleActive]}
              onPress={() => setShowBriefing(!showBriefing)}
            >
              <View style={[styles.toggleDot, showBriefing && styles.toggleDotActive]} />
            </TouchableOpacity>
          </View>
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Start Debate" onPress={handleStart} size="large" style={styles.startBtn} />
      </View>
    </SafeAreaView>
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
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  topicScroll: {
    marginHorizontal: -Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  topicRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  topicCard: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 96,
    height: 80,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.card,
    gap: 4,
  },
  topicCardActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  topicLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  topicLabelActive: {
    color: Colors.text,
  },
  diffRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  diffCard: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.card,
    alignItems: 'center',
  },
  diffCardActive: {
    backgroundColor: Colors.primary,
  },
  diffLabel: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  diffLabelActive: {
    color: Colors.text,
  },
  personaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  personaCard: {
    width: '48%',
    flexGrow: 1,
    alignItems: 'center',
    gap: 4,
  },
  personaCardActive: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  personaName: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  personaNameActive: {
    color: Colors.primary,
  },
  personaDesc: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  timeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  timeCard: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.card,
    alignItems: 'center',
  },
  timeCardActive: {
    backgroundColor: Colors.primary,
  },
  timeValue: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  timeValueActive: {
    color: Colors.text,
  },
  timeDesc: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
  },
  briefingCard: {
    marginTop: Spacing.lg,
  },
  briefingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  briefingInfo: {
    flex: 1,
  },
  briefingTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  briefingDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleActive: {
    backgroundColor: Colors.primary,
  },
  toggleDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.textMuted,
  },
  toggleDotActive: {
    backgroundColor: Colors.text,
    alignSelf: 'flex-end',
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  startBtn: {
    width: '100%',
  },
});
