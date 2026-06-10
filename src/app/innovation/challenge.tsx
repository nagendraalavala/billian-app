import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Timer } from '../../components/Timer';
import { ChatBubble } from '../../components/ChatBubble';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import type { DebateMessage } from '../../types';

const INVESTOR_RESPONSES = [
  "Interesting concept, but how do you plan to monetize? What's your revenue model for the first 12 months?",
  "I see the vision, but the market is crowded. What makes your solution 10x better than existing alternatives?",
  "Your unit economics don't add up. Walk me through the customer acquisition cost versus lifetime value.",
  "That's a bold claim. Do you have any data or pilot results to back it up? I need evidence, not just enthusiasm.",
  "I like the idea, but scalability concerns me. How does this work with 10,000 users versus 10 million?",
];

export default function InnovationChallengeScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<DebateMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(120);
  const flatListRef = useRef<FlatList>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Opening prompt
    const opening: DebateMessage = {
      id: 'opening',
      senderId: 'ai',
      senderName: 'Innovation AI',
      content: "Welcome to Pitch Mode! 🚀\n\nHere's your challenge:\n\n\"EV batteries take 45 minutes to charge vs 3 minutes for petrol. Propose an innovative solution to make electric vehicles as convenient as traditional cars.\"\n\nYou have 2 minutes. Pitch your solution — I'll ask tough investor questions!",
      timestamp: new Date().toISOString(),
      isAI: true,
    };
    setMessages([opening]);

    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleTimeUp = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    // Show results
    const verdict: DebateMessage = {
      id: 'verdict',
      senderId: 'ai',
      senderName: 'Investor Panel',
      content: "⏰ Time's up!\n\n📊 Panel Verdict:\n\nCreativity: 8/10\nFeasibility: 7/10\nBusiness Viability: 6/10\nDelivery: 8/10\n\n💰 Decision: CONDITIONAL OFFER\n\nWe'd fund this with a proven pilot. Your creativity is strong but the financials need work. Come back with unit economics!",
      timestamp: new Date().toISOString(),
      isAI: true,
    };
    setMessages((prev) => [...prev, verdict]);

    setTimeout(() => {
      router.back();
    }, 5000);
  }, [router]);

  const handleSend = () => {
    if (!inputText.trim() || isThinking) return;

    const userMsg: DebateMessage = {
      id: `msg_${Date.now()}`,
      senderId: 'user_1',
      senderName: 'You',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
      isAI: false,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    setTimeout(() => {
      const response: DebateMessage = {
        id: `ai_${Date.now()}`,
        senderId: 'ai',
        senderName: 'Investor',
        content: INVESTOR_RESPONSES[Math.floor(Math.random() * INVESTOR_RESPONSES.length)],
        timestamp: new Date().toISOString(),
        isAI: true,
      };
      setMessages((prev) => [...prev, response]);
      setIsThinking(false);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Timer remainingTime={timeRemaining} totalTime={120} onTimeUp={handleTimeUp} />
        <View style={styles.modeBadge}>
          <Ionicons name="rocket" size={16} color={Colors.secondary} />
          <Text style={styles.modeText}>Pitch</Text>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={({ item }) => (
          <ChatBubble
            message={item.content}
            isUser={!item.isAI}
            senderName={item.senderName}
            timestamp={item.timestamp}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={
          isThinking ? (
            <View style={styles.thinkingBubble}>
              <Text style={styles.thinkingText}>Investor is reviewing...</Text>
            </View>
          ) : null
        }
      />

      {/* Input */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Pitch your solution..."
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={1000}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
            onPress={handleSend}
            disabled={!inputText.trim() || isThinking}
          >
            <Ionicons name="send" size={20} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.secondary + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  modeText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.secondary,
  },
  messages: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  thinkingBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.xs,
  },
  thinkingText: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.backgroundLight,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: FontSizes.lg,
    color: Colors.text,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: Colors.surface,
  },
});
