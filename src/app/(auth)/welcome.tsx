import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { useAppDispatch } from '../../hooks/useAppStore';
import { setUser } from '../../store/slices/authSlice';

export default function WelcomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleGoogleSignIn = () => {
    // In production, this would use expo-auth-session with Google OAuth
    const mockUser = {
      id: 'user_1',
      name: 'Debate Champion',
      email: 'user@billian.app',
      ageGroup: 'adults' as const,
      preferredTopics: [],
      difficulty: 'medium' as const,
      inputMode: 'text' as const,
      eloRating: 1200,
      skillScore: { overall: 0, communication: 0, logic: 0, innovation: 0, persuasion: 0 },
      streakDays: 0,
      totalPoints: 0,
      badges: [],
      createdAt: new Date().toISOString(),
    };
    dispatch(setUser(mockUser));
    router.push('/(auth)/onboarding');
  };

  const handleAppleSignIn = () => {
    handleGoogleSignIn(); // Same mock flow
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>B</Text>
          </View>
          <Text style={styles.title}>BILLIAN</Text>
          <Text style={styles.tagline}>Debate. Innovate. Persuade.</Text>
        </View>

        <View style={styles.features}>
          <FeatureItem
            icon="chatbubbles"
            title="AI-Powered Debates"
            description="Sharpen your skills against intelligent AI opponents"
          />
          <FeatureItem
            icon="people"
            title="Challenge Friends"
            description="Live real-time debates with friends"
          />
          <FeatureItem
            icon="bulb"
            title="Innovation Thinking"
            description="Solve real-world problems like a Shark Tank pitch"
          />
          <FeatureItem
            icon="trophy"
            title="Compete & Grow"
            description="Tournaments, leaderboards, and skill tracking"
          />
        </View>

        <View style={styles.buttons}>
          <Button
            title="Continue with Google"
            onPress={handleGoogleSignIn}
            variant="primary"
            size="large"
            icon={<Ionicons name="logo-google" size={20} color={Colors.text} />}
            style={styles.googleBtn}
          />
          <Button
            title="Continue with Apple"
            onPress={handleAppleSignIn}
            variant="outline"
            size="large"
            icon={<Ionicons name="logo-apple" size={20} color={Colors.primary} />}
          />
        </View>

        <Text style={styles.terms}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function FeatureItem({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={24} color={Colors.primary} />
      </View>
      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  hero: {
    alignItems: 'center',
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xl,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  logoText: {
    fontSize: 40,
    fontWeight: '900',
    color: Colors.text,
  },
  title: {
    fontSize: FontSizes.xxxl,
    fontWeight: '900',
    color: Colors.text,
    letterSpacing: 4,
  },
  tagline: {
    fontSize: FontSizes.lg,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    letterSpacing: 1,
  },
  features: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  featureDesc: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  buttons: {
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  googleBtn: {
    backgroundColor: Colors.primary,
  },
  terms: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
