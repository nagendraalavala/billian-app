import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../components/Button';
import { TopicChip } from '../../components/TopicChip';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { DEBATE_TOPICS } from '../../constants/topics';
import { useAppDispatch } from '../../hooks/useAppStore';
import { setOnboarded, updateTopics, updateDifficulty, updateInputMode, updateProfile } from '../../store/slices/authSlice';
import type { DebateTopic, DifficultyLevel, InputMode } from '../../types';

type Step = 'name' | 'topics' | 'difficulty' | 'input';

export default function OnboardingScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [step, setStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<DebateTopic[]>([]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');
  const [inputMode, setInputMode] = useState<InputMode>('text');

  const toggleTopic = (topic: DebateTopic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleNext = () => {
    if (step === 'name') {
      if (!name.trim()) {
        Alert.alert('Required', 'Please enter your name');
        return;
      }
      setStep('topics');
    } else if (step === 'topics') {
      if (selectedTopics.length < 3) {
        Alert.alert('Select Topics', 'Please select at least 3 topics');
        return;
      }
      setStep('difficulty');
    } else if (step === 'difficulty') {
      setStep('input');
    } else {
      dispatch(updateProfile({ name: name.trim() }));
      dispatch(updateTopics(selectedTopics));
      dispatch(updateDifficulty(difficulty));
      dispatch(updateInputMode(inputMode));
      dispatch(setOnboarded(true));
      router.replace('/(tabs)');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progress}>
        {(['name', 'topics', 'difficulty', 'input'] as Step[]).map((s, i) => (
          <View
            key={s}
            style={[
              styles.dot,
              s === step && styles.dotActive,
              (['name', 'topics', 'difficulty', 'input'].indexOf(step) > i) && styles.dotComplete,
            ]}
          />
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {step === 'name' && (
          <View>
            <Text style={styles.heading}>What should we call you?</Text>
            <Text style={styles.sub}>This will be your display name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor={Colors.textMuted}
              autoFocus
            />
          </View>
        )}

        {step === 'topics' && (
          <View>
            <Text style={styles.heading}>Pick your interests</Text>
            <Text style={styles.sub}>Select at least 3 topics ({selectedTopics.length} selected)</Text>
            <View style={styles.chips}>
              {DEBATE_TOPICS.map((topic) => (
                <TopicChip
                  key={topic.id}
                  label={topic.label}
                  icon={topic.icon}
                  selected={selectedTopics.includes(topic.id)}
                  onPress={() => toggleTopic(topic.id)}
                />
              ))}
            </View>
          </View>
        )}

        {step === 'difficulty' && (
          <View>
            <Text style={styles.heading}>Choose your level</Text>
            <Text style={styles.sub}>You can change this anytime</Text>
            <View style={styles.options}>
              {([
                { id: 'easy', label: 'Easy', desc: 'Gentle pushback, great for beginners' },
                { id: 'medium', label: 'Medium', desc: 'Expects logic + examples' },
                { id: 'tough', label: 'Tough', desc: 'Expert-level, challenges every claim' },
              ] as const).map((d) => (
                <OptionCard
                  key={d.id}
                  label={d.label}
                  description={d.desc}
                  selected={difficulty === d.id}
                  onPress={() => setDifficulty(d.id)}
                />
              ))}
            </View>
          </View>
        )}

        {step === 'input' && (
          <View>
            <Text style={styles.heading}>How do you want to debate?</Text>
            <Text style={styles.sub}>Voice mode available in Phase 2</Text>
            <View style={styles.options}>
              {([
                { id: 'text', label: 'Text', desc: 'Type your arguments' },
                { id: 'voice', label: 'Voice', desc: 'Speak your arguments (coming soon)' },
                { id: 'both', label: 'Both', desc: 'Switch between text and voice' },
              ] as const).map((m) => (
                <OptionCard
                  key={m.id}
                  label={m.label}
                  description={m.desc}
                  selected={inputMode === m.id}
                  onPress={() => setInputMode(m.id)}
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={step === 'input' ? "Let's Debate!" : 'Next'}
          onPress={handleNext}
          size="large"
          style={styles.nextBtn}
        />
      </View>
    </SafeAreaView>
  );
}

function OptionCard({
  label,
  description,
  selected,
  onPress,
}: {
  label: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Button
      title=""
      onPress={onPress}
      variant={selected ? 'primary' : 'outline'}
      style={styles.optionCard}
      textStyle={{ display: 'none' }}
      icon={
        <View style={styles.optionContent}>
          <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>{label}</Text>
          <Text style={[styles.optionDesc, selected && styles.optionDescSelected]}>{description}</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 24,
  },
  dotComplete: {
    backgroundColor: Colors.accent,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  heading: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  sub: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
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
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  options: {
    gap: Spacing.md,
  },
  optionCard: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'flex-start',
  },
  optionContent: {
    flex: 1,
    alignItems: 'flex-start',
  },
  optionLabel: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.primary,
  },
  optionLabelSelected: {
    color: Colors.text,
  },
  optionDesc: {
    fontSize: FontSizes.md,
    color: Colors.textMuted,
    marginTop: 4,
  },
  optionDescSelected: {
    color: Colors.textSecondary,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  nextBtn: {
    width: '100%',
  },
});
