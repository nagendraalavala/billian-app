import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSizes, BorderRadius, Spacing } from '../constants/theme';

interface TimerProps {
  remainingTime: number;
  totalTime: number;
  onTimeUp: () => void;
}

export function Timer({ remainingTime, totalTime, onTimeUp }: TimerProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const percentage = totalTime > 0 ? remainingTime / totalTime : 0;

  useEffect(() => {
    if (remainingTime <= 10 && remainingTime > 0) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.2, duration: 300, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [remainingTime, pulseAnim]);

  useEffect(() => {
    if (remainingTime <= 0) {
      onTimeUp();
    }
  }, [remainingTime, onTimeUp]);

  const getTimerColor = () => {
    if (percentage <= 0.1) return Colors.timerDanger;
    if (percentage <= 0.25) return Colors.timerWarning;
    return Colors.timerNormal;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(Math.max(0, seconds) / 60);
    const secs = Math.max(0, seconds) % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const timerColor = getTimerColor();

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: pulseAnim }] }]}>
      <View style={[styles.timerBg, { borderColor: timerColor }]}>
        <Ionicons name="timer-outline" size={18} color={timerColor} />
        <Text style={[styles.time, { color: timerColor }]}>{formatTime(remainingTime)}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  timerBg: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    backgroundColor: Colors.background,
  },
  time: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});
