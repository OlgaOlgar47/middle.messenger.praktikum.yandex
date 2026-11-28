import { chatSocketUrl, feedSocketUrl } from "@/config/api";
import { getLocale } from "@/locale";
import type { Message, SendMessageData } from "@/types";
import store from "@/store/Store";
import { errorHandler } from "@/utils/errorHandler";

export class WebSocketService {
  private socket: WebSocket | null = null;

  private feed: WebSocket | null = null;

  private feedStopped = true;

  private feedTimer: number | undefined;

  private feedDelay = 1000;

  private _chatId: number | null = null;

  private _token: string | null = null;

  private onMessageCallback: ((messages: Message[]) => void) | null = null;

  private onNewMessageCallback: ((message: Message) => void) | null = null;

  private onControlCallback:
    | ((event: { type: string; chatId: number; title?: string }) => void)
    | null = null;

  private onTranslatedCallback:
    | ((event: { id: number; translation: string; chat_id?: number }) => void)
    | null = null;

  private onReadCallback: ((event: { chatId: number; messageId: number }) => void) | null = null;

  private onRefreshCallback: (() => void) | null = null;

  private onSocketCloseCallback: ((chatId: number) => void) | null = null;

  private onIncomingCallback:
    | ((event: {
        chatId: number;
        content: string;
        translation?: string;
        title: string;
        author: string;
        update?: boolean;
      }) => void)
    | null = null;

  constructor() {
    this.handleOpen = this.handleOpen.bind(this);
    this.handleMessage = this.handleMessage.bind(this);
    this.handleChatClose = this.handleChatClose.bind(this);
    this.handleFeedClose = this.handleFeedClose.bind(this);
    this.handleError = this.handleError.bind(this);
  }

  // Подключение к WebSocket
  async connect(chatId: number, token: string): Promise<void> {
    this.dropChatSocket();
    this._chatId = chatId;
    this._token = token;
    const userId = this.getCurrentUserId();
    const wsUrl = chatSocketUrl(userId, chatId, token);
    this.socket = new WebSocket(wsUrl);
    this.socket.addEventListener("open", this.handleOpen);
    this.socket.addEventListener("message", this.handleMessage);
    this.socket.addEventListener("close", this.handleChatClose);
    this.socket.addEventListener("error", this.handleError);
  }

  connectFeed(): void {
    this.feedStopped = false;
    if (this.feed && this.feed.readyState !== WebSocket.CLOSED) return;
    window.clearTimeout(this.feedTimer);
    this.feed = new WebSocket(feedSocketUrl());
    this.feed.addEventListener("open", () => {
      this.feedDelay = 1000;
    });
    this.feed.addEventListener("message", this.handleMessage);
    this.feed.addEventListener("close", this.handleFeedClose);
  }

  disconnectFeed(): void {
    this.feedStopped = true;
    window.clearTimeout(this.feedTimer);
    if (!this.feed) return;
    const socket = this.feed;
    this.feed = null;
    socket.close();
  }

  disconnect(): void {
    this.dropChatSocket();
    this._chatId = null;
    this._token = null;
  }

  private dropChatSocket(): void {
    const { socket } = this;
    if (!socket) return;
    this.socket = null;
    socket.removeEventListener("open", this.handleOpen);
    socket.removeEventListener("message", this.handleMessage);
    socket.removeEventListener("close", this.handleChatClose);
    socket.removeEventListener("error", this.handleError);
    socket.close();
  }

  sendMessage(message: SendMessageData): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(
        JSON.stringify({
          content: message.content,
          type: message.type || "message",
          locale: getLocale(),
        })
      );
    } else {
      console.error("WebSocket не подключен");
    }
  }

  getOldMessages(offset: number = 0): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(
        JSON.stringify({
          content: offset.toString(),
          type: "get old",
        })
      );
    }
  }

  onMessages(callback: (messages: Message[]) => void): void {
    this.onMessageCallback = callback;
  }

  onNewMessage(callback: (message: Message) => void): void {
    this.onNewMessageCallback = callback;
  }

  onControl(callback: (event: { type: string; chatId: number; title?: string }) => void): void {
    this.onControlCallback = callback;
  }

  onTranslated(callback: (event: { id: number; translation: string }) => void): void {
    this.onTranslatedCallback = callback;
  }

  onRead(callback: (event: { chatId: number; messageId: number }) => void): void {
    this.onReadCallback = callback;
  }

  onRefresh(callback: () => void): void {
    this.onRefreshCallback = callback;
  }

  onSocketClose(callback: (chatId: number) => void): void {
    this.onSocketCloseCallback = callback;
  }

  onIncoming(
    callback: (event: {
      chatId: number;
      content: string;
      translation?: string;
      title: string;
      author: string;
      update?: boolean;
    }) => void
  ): void {
    this.onIncomingCallback = callback;
  }

  private handleOpen(): void {
    this.socket?.send(JSON.stringify({ type: "locale", locale: getLocale() }));
    setTimeout(() => {
      this.getOldMessages(0);
    }, 10);
  }

  private handleMessage(event: MessageEvent): void {
    try {
      const data = JSON.parse(event.data);

      if (Array.isArray(data)) {
        if (this.onMessageCallback) {
          this.onMessageCallback(data);
        }
      } else if (data.type === "message") {
        if (this.onNewMessageCallback) {
          this.onNewMessageCallback(data);
        }
      } else if (data.type === "message-translated") {
        this.onTranslatedCallback?.(data);
      } else if (data.type === "read") {
        this.onReadCallback?.(data);
      } else if (data.type === "incoming") {
        this.onIncomingCallback?.(data);
      } else if (data.type === "chat-updated" || data.type === "chat-deleted") {
        this.onControlCallback?.(data);
      } else if (data.type === "chats-refresh") {
        this.onRefreshCallback?.();
      }
    } catch (error) {
      console.error("Ошибка парсинга сообщения WebSocket:", error);
    }
  }

  private handleChatClose(event: Event): void {
    const socket = event.target as WebSocket;
    if (socket !== this.socket) return;
    this.socket = null;
    const chatId = this._chatId;
    this._chatId = null;
    this._token = null;
    if (chatId != null) this.onSocketCloseCallback?.(chatId);
  }

  private handleFeedClose(event: Event): void {
    const socket = event.target as WebSocket;
    if (socket !== this.feed) return;
    this.feed = null;
    if (this.feedStopped) return;
    const wait = this.feedDelay;
    this.feedDelay = Math.min(this.feedDelay * 2, 15000);
    this.feedTimer = window.setTimeout(() => this.connectFeed(), wait);
  }

  private handleError(error: Event): void {
    console.error("Ошибка WebSocket:", error);
    errorHandler.handleError(new Error("WebSocket connection error"));
  }

  private getCurrentUserId(): number {
    const state = store.getState();

    if (state.user && (state.user as { id: number }).id) {
      return (state.user as { id: number }).id;
    }

    const userData = localStorage.getItem("user");
    if (userData) {
      const user = JSON.parse(userData);
      return user.id;
    }

    throw new Error("Пользователь не авторизован");
  }

  isConnected(): boolean {
    return this.socket !== null && this.socket.readyState === WebSocket.OPEN;
  }

  getCurrentChatId(): number | null {
    return this._chatId;
  }

  getCurrentToken(): string | null {
    return this._token;
  }
}

export const webSocketService = new WebSocketService();
