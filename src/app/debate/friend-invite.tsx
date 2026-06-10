import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, Share } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';

const MOCK_FRIENDS = [
  { id: 'f1', name: 'LogicKing', elo: 1850, online: true },
  { id: 'f2', name: 'DebateMaster', elo: 2100, online: true },
  { id: 'f3', name: 'ThinkFast', elo: 1600, online: false },
  { id: 'f4', name: 'RhetoricWiz', elo: 1900, online: true },
  { id: 'f5', name: 'ArgumentPro', elo: 1750, online: false },
];

export default function FriendInviteScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);

  const filteredFriends = MOCK_FRIENDS.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleShareLink = async () => {
    try {
      await Share.share({
        message: "I'm challenging you to a debate on Billian! Click to join: https://billian.app/invite/abc123",
      });
    } catch {
      // Share cancelled
    }
  };

  const handleChallenge = () => {
    if (!selectedFriend) return;
    // In production, this would send a WebSocket invite
    router.push('/debate/setup');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Share Link */}
      <Card style={styles.shareCard}>
        <View style={styles.shareContent}>
          <Ionicons name="link" size={24} color={Colors.primary} />
          <View style={styles.shareText}>
            <Text style={styles.shareTitle}>Share Invite Link</Text>
            <Text style={styles.shareDesc}>Anyone with the link can join</Text>
          </View>
          <Button title="Share" onPress={handleShareLink} variant="primary" size="small" />
        </View>
      </Card>

      {/* Search */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search friends by username..."
          placeholderTextColor={Colors.textMuted}
        />
      </View>

      {/* Friends List */}
      <Text style={styles.sectionTitle}>Friends</Text>
      <FlatList
        data={filteredFriends}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.friendRow, selectedFriend === item.id && styles.friendRowActive]}
            onPress={() => setSelectedFriend(item.id)}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
            </View>
            <View style={styles.friendInfo}>
              <Text style={styles.friendName}>{item.name}</Text>
              <Text style={styles.friendElo}>Elo {item.elo}</Text>
            </View>
            <View style={[styles.onlineDot, { backgroundColor: item.online ? Colors.success : Colors.textMuted }]} />
            {selectedFriend === item.id && (
              <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />
            )}
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {/* Challenge Button */}
      <View style={styles.footer}>
        <Button
          title="Challenge to Debate"
          onPress={handleChallenge}
          size="large"
          disabled={!selectedFriend}
          style={styles.challengeBtn}
          icon={<Ionicons name="flash" size={20} color={Colors.text} />}
        />
        <Text style={styles.note}>
          Both players must be online for Friend Mode. Invite expires in 5 minutes.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
  },
  shareCard: {
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  shareContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  shareText: {
    flex: 1,
  },
  shareTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  shareDesc: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  searchInput: {
    flex: 1,
    paddingVertical: Spacing.md,
    fontSize: FontSizes.lg,
    color: Colors.text,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  list: {
    paddingBottom: Spacing.md,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
    backgroundColor: Colors.card,
  },
  friendRowActive: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary + '30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.primary,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  friendElo: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  footer: {
    paddingVertical: Spacing.md,
  },
  challengeBtn: {
    width: '100%',
  },
  note: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});
