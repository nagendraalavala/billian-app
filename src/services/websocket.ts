import { io, Socket } from 'socket.io-client';

const WS_URL = process.env.EXPO_PUBLIC_WS_URL || 'https://api.billian.app';

type MessageHandler = (data: unknown) => void;

class WebSocketService {
  private socket: Socket | null = null;
  private handlers: Map<string, Set<MessageHandler>> = new Map();

  connect(token: string): void {
    if (this.socket?.connected) return;

    this.socket = io(WS_URL, {
      auth: { token },
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('WebSocket connected');
    });

    this.socket.on('disconnect', (reason) => {
      console.log('WebSocket disconnected:', reason);
    });

    this.socket.onAny((event: string, data: unknown) => {
      const eventHandlers = this.handlers.get(event);
      if (eventHandlers) {
        eventHandlers.forEach((handler) => handler(data));
      }
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  on(event: string, handler: MessageHandler): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler);

    return () => {
      this.handlers.get(event)?.delete(handler);
    };
  }

  emit(event: string, data?: unknown): void {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    }
  }

  joinDebateRoom(sessionId: string): void {
    this.emit('join_debate', { sessionId });
  }

  leaveDebateRoom(sessionId: string): void {
    this.emit('leave_debate', { sessionId });
  }

  sendArgument(sessionId: string, message: string): void {
    this.emit('debate_message', { sessionId, message });
  }
}

export const wsService = new WebSocketService();
