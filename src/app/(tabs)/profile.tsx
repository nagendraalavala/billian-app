import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppStore';
import { logout } from '../../store/slices/authSlice';

export default function ProfileScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/(auth)/welcome');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'B'}</Text>
          </View>
          <Text style={styles.name}>{user?.name || 'Debater'}</Text>
          <Text style={styles.email}>{user?.email || ''}</Text>
          <View style={styles.eloBadge}>
            <Ionicons name="shield-checkmark" size={16} color={Colors.gold} />
            <Text style={styles.eloText}>Elo {user?.eloRating || 1200}</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatBox label="Total Points" value={(user?.totalPoints || 0).toLocaleString()} color={Colors.primary} />
          <StatBox label="Win Streak" value={`${user?.streakDays || 0} days`} color={Colors.warning} />
          <StatBox label="Badges" value={`${user?.badges.length || 0}`} color={Colors.accent} />
          <StatBox label="Skill Score" value={`${user?.skillScore.overall || 0}`} color={Colors.secondary} />
        </View>

        {/* Skill Breakdown */}
        <Text style={styles.sectionTitle}>Skill Breakdown</Text>
        <Card>
          {[
            { label: 'Communication', value: user?.skillScore.communication || 0, color: Colors.primary },
            { label: 'Logic', value: user?.skillScore.logic || 0, color: Colors.accent },
            { label: 'Innovation', value: user?.skillScore.innovation || 0, color: Colors.warning },
            { label: 'Persuasion', value: user?.skillScore.persuasion || 0, color: Colors.secondary },
          ].map((skill) => (
            <View key={skill.label} style={styles.skillRow}>
              <Text style={styles.skillLabel}>{skill.label}</Text>
              <View style={styles.skillBar}>
                <View style={[styles.skillFill, { width: `${skill.value}%`, backgroundColor: skill.color }]} />
              </View>
              <Text style={[styles.skillValue, { color: skill.color }]}>{skill.value}</Text>
            </View>
          ))}
        </Card>

        {/* Badges */}
        <Text style={styles.sectionTitle}>Badges</Text>
        <Card>
          {user?.badges && user.badges.length > 0 ? (
            <View style={styles.badgeGrid}>
              {user.badges.map((badge) => (
                <View key={badge.id} style={styles.badgeItem}>
                  <Text style={styles.badgeIcon}>{badge.icon}</Text>
                  <Text style={styles.badgeName}>{badge.name}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noBadges}>
              Win debates to earn your first badge!
            </Text>
          )}
        </Card>

        {/* Settings */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <Card>
          <SettingItem icon="notifications-outline" label="Notifications" />
          <SettingItem icon="language-outline" label="Language" />
          <SettingItem icon="shield-outline" label="Privacy" />
          <SettingItem icon="help-circle-outline" label="Help & Support" />
          <SettingItem icon="document-text-outline" label="Terms of Service" />
        </Card>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={Colors.error} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatBox({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SettingItem({ icon, label }: { icon: string; label: string }) {
  return (
    <TouchableOpacity style={styles.settingItem}>
      <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={22} color={Colors.textSecondary} />
      <Text style={styles.settingLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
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
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: FontSizes.xxxl,
    fontWeight: '800',
    color: Colors.text,
  },
  name: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.text,
  },
  email: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  eloBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.sm,
    backgroundColor: Colors.gold + '15',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  eloText: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.gold,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  skillLabel: {
    width: 100,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  skillBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
  },
  skillFill: {
    height: '100%',
    borderRadius: 4,
  },
  skillValue: {
    width: 30,
    fontSize: FontSizes.sm,
    fontWeight: '700',
    textAlign: 'right',
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  badgeItem: {
    alignItems: 'center',
    width: 72,
  },
  badgeIcon: {
    fontSize: 32,
  },
  badgeName: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  noBadges: {
    textAlign: 'center',
    color: Colors.textMuted,
    fontSize: FontSizes.md,
    paddingVertical: Spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingLabel: {
    flex: 1,
    fontSize: FontSizes.lg,
    color: Colors.text,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  logoutText: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.error,
  },
});
