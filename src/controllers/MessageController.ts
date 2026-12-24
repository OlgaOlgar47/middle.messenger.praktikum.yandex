import { messagesAPI } from "@/api/messages";
import { webSocketService } from "@/services/WebSocketService";
import { Toast } from "@/utils/toast";
import { text } from "@/locale";
import { contactName } from "@/utils/chatFace";
import { alertNewMessage } from "@/utils/notify";
import { ChatController } from "@/controllers/ChatController";
import store from "@/store/Store";
import type { Chat, Message, SendMessageData } from "@/types";

const blankUser = {
  first_name: "",
  second_name: "",
  avatar: null,
  email: "",
  login: "",
  phone: "",
};

function byTime(left: Message, right: Message): number {
  return new Date(left.time).getTime() - new Date(right.time).getTime();
}

export class MessageController {
  private currentChatId: number | null = null;

  private messages: Message[] = [];

  private loaderTimer: number | undefined;

  constructor() {
    webSocketService.onSocketClose((chatId) => this.reconnect(chatId));
    webSocketService.onRefresh(() => {
      ChatController.getChats({ silent: true }).catch(() => undefined);
    });
    webSocketService.onMessages((messages) => this.showHistory(messages));
    webSocketService.onControl((event) => this.showControl(event));
    webSocketService.onTranslated((update) => this.showTranslation(update));
    webSocketService.onNewMessage((message) => this.showMessage(message));
  }

  async connectToChat(chatId: number, silent = false): Promise<void> {
    try {
      const { token } = await messagesAPI.getChatToken(chatId);
      await webSocketService.connect(chatId, token);
      this.currentChatId = chatId;
      window.clearTimeout(this.loaderTimer);
      this.loaderTimer = window.setTimeout(() => {
        store.set("isLoadingMessages", false);
      }, 5000);
    } catch (error) {
      console.error("Ошибка подключения к чату:", error);
      store.set("isLoadingMessages", false);
      if (!silent) Toast.error(text().chatConnectError);
    }
  }

  disconnectFromChat(): void {
    webSocketService.disconnect();
    this.currentChatId = null;
    this.messages = [];
  }

  sendMessage(content: string): void {
    if (!this.currentChatId) {
      Toast.error(text().pickChatToSend);
      return;
    }

    if (!content.trim()) {
      Toast.error(text().messageEmpty);
      return;
    }

    const messageData: SendMessageData = {
      content: content.trim(),
      type: "message",
    };

    try {
      webSocketService.sendMessage(messageData);
    } catch (error) {
      console.error("Ошибка отправки сообщения:", error);
      Toast.error(text().messageSendError);
    }
  }

  getMessages(): Message[] {
    return this.messages;
  }

  loadOldMessages(): void {
    if (this.currentChatId) {
      webSocketService.getOldMessages(this.messages.length);
    }
  }

  isConnected(): boolean {
    return webSocketService.isConnected();
  }

  getCurrentChatId(): number | null {
    return this.currentChatId;
  }

  private reconnect(chatId: number): void {
    if (this.currentChatId !== chatId) return;
    window.setTimeout(() => {
      if (this.currentChatId !== chatId || webSocketService.isConnected()) return;
      this.connectToChat(chatId, true).catch(() => undefined);
    }, 800);
  }

  private me(): number {
    const { user } = store.getState();
    return Number((user as { id?: number } | null)?.id || 0);
  }

  private showHistory(messages: Message[]): void {
    const chatId = this.currentChatId;
    if (!chatId) return;
    const foreign = messages.some((item) => item.chat_id && item.chat_id !== chatId);
    if (foreign) return;
    store.set(`messagesByChat.${chatId}`, [...messages].sort(byTime));
    window.clearTimeout(this.loaderTimer);
    store.set("isLoadingMessages", false);
    if (!document.hidden) ChatController.markRead(chatId).catch(() => undefined);
  }

  private showControl(event: { type: string; chatId: number; title?: string }): void {
    if (event.type === "chat-updated" && event.title) {
      const { title } = event;
      store.set(
        "chats",
        store
          .getState()
          .chats.map((chat: Chat) => (chat.id === event.chatId ? { ...chat, title } : chat))
      );
      return;
    }
    if (event.type !== "chat-deleted") return;
    store.set(
      "chats",
      store.getState().chats.filter((chat: Chat) => chat.id !== event.chatId)
    );
    if (this.currentChatId !== event.chatId) return;
    this.disconnectFromChat();
    store.set("selectedChatId", undefined);
    store.set("isLoadingMessages", false);
  }

  private showTranslation(update: { id: number; translation: string; chat_id?: number }): void {
    const chatId = update.chat_id || this.currentChatId;
    if (!chatId) return;
    const prev = store.getState().messagesByChat[chatId] || [];
    if (prev.some((item) => item.id === update.id)) {
      store.set(
        `messagesByChat.${chatId}`,
        prev.map((item) =>
          item.id === update.id ? { ...item, translation: update.translation } : item
        )
      );
    }
    const last = prev[prev.length - 1];
    if (last && last.id !== update.id) return;
    store.set(
      "chats",
      store.getState().chats.map((chat: Chat) => {
        if (chat.id !== chatId || !chat.last_message) return chat;
        return {
          ...chat,
          last_message: { ...chat.last_message, translation: update.translation },
        };
      })
    );
  }

  private showMessage(message: Message): void {
    const chatId = message.chat_id;
    const known = store.getState().chats.some((chat) => chat.id === chatId);
    if (!known) {
      ChatController.getChats({ silent: true }).catch(() => undefined);
      return;
    }
    const thread = store.getState().messagesByChat[chatId] || [];
    if (thread.some((item) => item.id === message.id)) return;
    const mine = message.user_id === this.me();
    const open = this.currentChatId === chatId && !document.hidden;
    store.set(
      "chats",
      store.getState().chats.map((chat: Chat) => {
        if (chat.id !== chatId) return chat;
        let unread = chat.unread_count;
        if (open) unread = 0;
        else if (!mine) unread += 1;
        return this.withPreview(chat, message, unread);
      })
    );
    if (this.currentChatId !== chatId) {
      if (!mine) this.notify(chatId, message);
      return;
    }
    const prev = store.getState().messagesByChat[chatId] || [];
    store.set(`messagesByChat.${chatId}`, [...prev, message].sort(byTime));
    if (mine) return;
    if (document.hidden) this.notify(chatId, message);
    else ChatController.markRead(chatId).catch(() => undefined);
  }

  private withPreview(chat: Chat, message: Message, unread: number): Chat {
    return {
      ...chat,
      unread_count: unread,
      last_message: {
        user: chat.last_message?.user || blankUser,
        time: message.time,
        content: message.content,
        translation: message.translation || "",
        user_id: message.user_id,
      },
    };
  }

  private notify(chatId: number, message: Message): void {
    const chat = store.getState().chats.find((item) => item.id === chatId);
    const name = chat ? contactName(chat) : "URUS";
    alertNewMessage(chatId, name, "", message.content, message.translation);
  }
}

export const messageController = new MessageController();
