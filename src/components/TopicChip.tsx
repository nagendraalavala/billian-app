import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSizes, BorderRadius, Spacing } from '../constants/theme';

interface TopicChipProps {
  label: string;
  icon: string;
  selected: boolean;
  onPress: () => void;
}

export function TopicChip({ label, icon, selected, onPress }: TopicChipProps) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons
        name={icon as keyof typeof Ionicons.glyphMap}
        size={18}
        color={selected ? Colors.text : Colors.textSecondary}
      />
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  selected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '20',
  },
  label: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  selectedLabel: {
    color: Colors.text,
  },
});
