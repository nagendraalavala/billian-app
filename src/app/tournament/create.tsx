import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { DEBATE_TOPICS, SESSION_TIMES } from '../../constants/topics';
import type { DifficultyLevel, DebateTopic } from '../../types';

export default function CreateTournamentScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [format, setFormat] = useState<'round_robin' | 'elimination'>('elimination');
  const [maxPlayers, setMaxPlayers] = useState(8);
  const [topic, setTopic] = useState<DebateTopic | null>(null);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');
  const [timeLimit, setTimeLimit] = useState(300);

  const handleCreate = () => {
    // In production, this would call the API to create the tournament
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Name */}
        <Text style={styles.label}>League Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="My Debate League"
          placeholderTextColor={Colors.textMuted}
        />

        {/* Format */}
        <Text style={styles.label}>Format</Text>
        <View style={styles.row}>
          {(['elimination', 'round_robin'] as const).map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.option, format === f && styles.optionActive]}
              onPress={() => setFormat(f)}
            >
              <Text style={[styles.optionText, format === f && styles.optionTextActive]}>
                {f === 'round_robin' ? 'Round Robin' : 'Elimination'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Max Players */}
        <Text style={styles.label}>Max Players (4-32)</Text>
        <View style={styles.row}>
          {[4, 8, 16, 32].map((n) => (
            <TouchableOpacity
              key={n}
              style={[styles.option, maxPlayers === n && styles.optionActive]}
              onPress={() => setMaxPlayers(n)}
            >
              <Text style={[styles.optionText, maxPlayers === n && styles.optionTextActive]}>
                {n}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Topic Category */}
        <Text style={styles.label}>Topic Category</Text>
        <View style={styles.chipRow}>
          {DEBATE_TOPICS.slice(0, 8).map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[styles.chip, topic === t.id && styles.chipActive]}
              onPress={() => setTopic(t.id)}
            >
              <Text style={[styles.chipText, topic === t.id && styles.chipTextActive]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Difficulty */}
        <Text style={styles.label}>Difficulty</Text>
        <View style={styles.row}>
          {(['easy', 'medium', 'tough'] as DifficultyLevel[]).map((d) => (
            <TouchableOpacity
              key={d}
              style={[styles.option, difficulty === d && styles.optionActive]}
              onPress={() => setDifficulty(d)}
            >
              <Text style={[styles.optionText, difficulty === d && styles.optionTextActive]}>
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Time Limit */}
        <Text style={styles.label}>Session Time</Text>
        <View style={styles.row}>
          {SESSION_TIMES.slice(0, 4).map((t) => (
            <TouchableOpacity
              key={t.value}
              style={[styles.option, timeLimit === t.value && styles.optionActive]}
              onPress={() => setTimeLimit(t.value)}
            >
              <Text style={[styles.optionText, timeLimit === t.value && styles.optionTextActive]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Create League"
          onPress={handleCreate}
          size="large"
          disabled={!name.trim()}
          style={styles.createBtn}
          icon={<Ionicons name="trophy" size={20} color={Colors.text} />}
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
  label: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: FontSizes.lg,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  option: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.card,
    alignItems: 'center',
  },
  optionActive: {
    backgroundColor: Colors.primary,
  },
  optionText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  optionTextActive: {
    color: Colors.text,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.card,
  },
  chipActive: {
    backgroundColor: Colors.primary,
  },
  chipText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.text,
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  createBtn: {
    width: '100%',
  },
});
