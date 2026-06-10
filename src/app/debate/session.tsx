import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Timer } from '../../components/Timer';
import { ChatBubble } from '../../components/ChatBubble';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { addMessage, updateTimer, endSession, setResult, useHint } from '../../store/slices/debateSlice';
import type { DebateMessage } from '../../types';

const AI_RESPONSES = [
  "That's an interesting point, but have you considered the counter-argument? The evidence actually suggests the opposite when we look at longitudinal studies from the past decade.",
  "While I appreciate your perspective, I'd argue that the data paints a different picture. Multiple peer-reviewed studies have shown that the correlation you're referencing doesn't hold under scrutiny.",
  "You raise a valid concern, but let me challenge that assumption. If we apply the same logic to other domains, the inconsistency becomes apparent. Consider this alternative framing...",
  "I see where you're coming from, but that argument relies on a premise that hasn't been established. The burden of proof here requires more than anecdotal evidence.",
  "Interesting reasoning, but it overlooks a crucial factor. When we account for externalities and long-term consequences, the picture shifts dramatically.",
];

export default function DebateSessionScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const session = useAppSelector((state) => state.debate.currentSession);
  const remainingTime = useAppSelector((state) => state.debate.remainingTime);
  const hintsUsed = useAppSelector((state) => state.debate.hintsUsed);
  const maxHints = useAppSelector((state) => state.debate.maxHints);

  const [inputText, setInputText] = useState('');
  const [isAIThinking, setIsAIThinking] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!session || session.status !== 'active') return;

    // Start countdown timer
    timerRef.current = setInterval(() => {
      dispatch(updateTimer(remainingTime - 1));
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [session?.status, remainingTime, dispatch]);

  // AI opening message
  useEffect(() => {
    if (session && session.messages.length === 0) {
      const opening: DebateMessage = {
        id: `msg_${Date.now()}`,
        senderId: 'ai',
        senderName: 'AI Opponent',
        content: `Let's debate: "${session.topic}"\n\nI'll take the opposing position. Make your best argument — I'll challenge every point. Good luck!`,
        timestamp: new Date().toISOString(),
        isAI: true,
      };
      dispatch(addMessage(opening));
    }
  }, [session, dispatch]);

  const handleTimeUp = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    dispatch(endSession());

    // Simulate AI judging
    setTimeout(() => {
      dispatch(
        setResult({
          winnerId: 'user_1',
          winnerName: 'You',
          scores: [
            {
              userId: 'user_1',
              userName: 'You',
              logic: 78,
              evidence: 72,
              counterArguing: 80,
              clarity: 85,
              consistency: 82,
              total: 79,
            },
          ],
          feedback: 'Strong argumentation with clear structure. Your counter-arguments were particularly effective.',
          improvementTips: [
            'Include more specific data points and statistics',
            'Address the emotional aspect of the argument',
            'Consider acknowledging valid points from the opposition before countering',
          ],
          strongestArgument: session?.messages.find((m) => !m.isAI)?.content || '',
          weakestMoment: 'Could have been more assertive in the opening statement',
        })
      );
      router.replace('/debate/result');
    }, 2000);
  }, [dispatch, router, session]);

  const handleSend = () => {
    if (!inputText.trim() || isAIThinking || session?.status !== 'active') return;

    const userMessage: DebateMessage = {
      id: `msg_${Date.now()}`,
      senderId: 'user_1',
      senderName: 'You',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
      isAI: false,
    };
    dispatch(addMessage(userMessage));
    setInputText('');
    setIsAIThinking(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: DebateMessage = {
        id: `msg_${Date.now()}_ai`,
        senderId: 'ai',
        senderName: 'AI Opponent',
        content: AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)],
        timestamp: new Date().toISOString(),
        isAI: true,
      };
      dispatch(addMessage(aiResponse));
      setIsAIThinking(false);
    }, 1500 + Math.random() * 2000);
  };

  const handleHint = () => {
    if (hintsUsed >= maxHints) return;
    dispatch(useHint());
    // Show hint (in production, this would call the API)
    const hintMessage: DebateMessage = {
      id: `hint_${Date.now()}`,
      senderId: 'system',
      senderName: 'Hint',
      content: '💡 Try addressing the economic impact angle — AI has not countered this yet.',
      timestamp: new Date().toISOString(),
      isAI: true,
    };
    dispatch(addMessage(hintMessage));
  };

  if (!session) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Loading session...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Timer remainingTime={remainingTime} totalTime={session.timeLimit} onTimeUp={handleTimeUp} />
        <TouchableOpacity
          style={[styles.hintBtn, hintsUsed >= maxHints && styles.hintBtnDisabled]}
          onPress={handleHint}
          disabled={hintsUsed >= maxHints}
        >
          <Ionicons name="bulb-outline" size={20} color={hintsUsed >= maxHints ? Colors.textMuted : Colors.warning} />
        </TouchableOpacity>
      </View>

      {/* Topic Banner */}
      <View style={styles.topicBanner}>
        <Text style={styles.topicText} numberOfLines={2}>{session.topic}</Text>
        <Text style={styles.difficultyText}>
          {session.difficulty.charAt(0).toUpperCase() + session.difficulty.slice(1)} · {session.aiPersona?.replace('_', ' ')}
        </Text>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={session.messages}
        renderItem={({ item }) => (
          <ChatBubble
            message={item.content}
            isUser={!item.isAI}
            senderName={item.senderName}
            timestamp={item.timestamp}
            score={item.score ? { overall: item.score.overall } : undefined}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={
          isAIThinking ? (
            <View style={styles.thinkingBubble}>
              <Text style={styles.thinkingText}>AI is thinking...</Text>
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
            placeholder="Type your argument..."
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={1000}
            editable={session.status === 'active' && !isAIThinking}
          />
          <TouchableOpacity
            style={[styles.sendBtn, (!inputText.trim() || isAIThinking) && styles.sendBtnDisabled]}
            onPress={handleSend}
            disabled={!inputText.trim() || isAIThinking}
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
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hintBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hintBtnDisabled: {
    opacity: 0.4,
  },
  topicBanner: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  topicText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text,
  },
  difficultyText: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginTop: 2,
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
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: Colors.surface,
  },
});
