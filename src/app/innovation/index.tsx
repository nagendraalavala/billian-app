import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { INNOVATION_CHALLENGES, INNOVATION_INDUSTRIES } from '../../constants/topics';
import type { InnovationChallengeType } from '../../types';

export default function InnovationScreen() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState<InnovationChallengeType>('find_problem');
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const handleStart = () => {
    router.push('/innovation/challenge');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.heroCard}>
          <Ionicons name="bulb" size={32} color={Colors.accent} />
          <Text style={styles.heroTitle}>Innovation Thinking</Text>
          <Text style={styles.heroSub}>
            Solve real-world problems, defend your ideas, and think like an entrepreneur
          </Text>
        </View>

        {/* Challenge Types */}
        <Text style={styles.sectionTitle}>Challenge Type</Text>
        {INNOVATION_CHALLENGES.map((challenge) => (
          <Card
            key={challenge.id}
            style={selectedType === challenge.id ? [styles.challengeCard, styles.challengeCardActive] : styles.challengeCard}
            onPress={() => setSelectedType(challenge.id)}
          >
            <View style={styles.challengeRow}>
              <View style={styles.challengeInfo}>
                <Text style={[styles.challengeName, selectedType === challenge.id && styles.challengeNameActive]}>
                  {challenge.label}
                </Text>
                <Text style={styles.challengeDesc}>{challenge.description}</Text>
              </View>
              {selectedType === challenge.id && (
                <Ionicons name="checkmark-circle" size={24} color={Colors.accent} />
              )}
            </View>
          </Card>
        ))}

        {/* Industry Selection */}
        <Text style={styles.sectionTitle}>Choose Industry</Text>
        <View style={styles.industryGrid}>
          {INNOVATION_INDUSTRIES.map((industry) => (
            <TouchableOpacity
              key={industry}
              style={[styles.industryChip, selectedIndustry === industry && styles.industryChipActive]}
              onPress={() => setSelectedIndustry(industry)}
            >
              <Text style={[styles.industryText, selectedIndustry === industry && styles.industryTextActive]}>
                {industry}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Pitch Mode Highlight */}
        {selectedType === 'pitch_mode' && (
          <Card style={styles.pitchCard}>
            <View style={styles.pitchRow}>
              <Ionicons name="rocket" size={28} color={Colors.secondary} />
              <View style={styles.pitchInfo}>
                <Text style={styles.pitchTitle}>Shark Tank Mode</Text>
                <Text style={styles.pitchDesc}>
                  2-minute pitch to a panel of 3 AI investors. They'll ask tough questions!
                </Text>
              </View>
            </View>
          </Card>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Start Challenge"
          onPress={handleStart}
          size="large"
          disabled={!selectedIndustry}
          style={styles.startBtn}
          icon={<Ionicons name="rocket" size={20} color={Colors.text} />}
        />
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
  heroCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    backgroundColor: Colors.accent + '10',
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
  },
  heroTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.text,
    marginTop: Spacing.sm,
  },
  heroSub: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  challengeCard: {
    marginBottom: Spacing.sm,
  },
  challengeCardActive: {
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  challengeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  challengeInfo: {
    flex: 1,
  },
  challengeName: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  challengeNameActive: {
    color: Colors.accent,
  },
  challengeDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  industryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  industryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.card,
  },
  industryChipActive: {
    backgroundColor: Colors.accent,
  },
  industryText: {
    fontSize: FontSizes.md,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  industryTextActive: {
    color: Colors.text,
  },
  pitchCard: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.secondary + '10',
    borderWidth: 1,
    borderColor: Colors.secondary + '30',
  },
  pitchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  pitchInfo: {
    flex: 1,
  },
  pitchTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.secondary,
  },
  pitchDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  startBtn: {
    width: '100%',
  },
});
