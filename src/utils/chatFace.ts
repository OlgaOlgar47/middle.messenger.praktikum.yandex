import type { Chat } from "@/types";
import { resourceUrl } from "@/config/api";
import store from "@/store/Store";

type Named = {
  first_name?: string;
  second_name?: string;
  display_name?: string | null;
  login?: string;
  avatar?: string | null;
};

const placeholder = "/images/avatar-placeholder.svg";

export function personName(user?: Named | null): string {
  if (!user) return "";
  const named = [user.first_name, user.second_name].filter(Boolean).join(" ").trim();
  return named || user.display_name || user.login || "";
}

function labels(user?: Named | null): string[] {
  if (!user) return [];
  const named = [user.first_name, user.second_name].filter(Boolean).join(" ").trim();
  return [named, user.display_name || "", user.login || ""].filter(Boolean);
}

export function contactName(chat: Chat): string {
  const peerName = personName(chat.peer);
  const title = chat.title?.trim() || "";
  const me = store.getState().user as Named | null;
  const known = labels(me).concat(labels(chat.peer));
  const saved = known.some((item) => item.toLowerCase() === title.toLowerCase());
  if (!title || saved) return peerName || title;
  return title;
}

export function contactPhoto(chat?: Chat): string {
  const peer = chat?.peer;
  if (peer) return peer.avatar ? resourceUrl(peer.avatar) : placeholder;
  if (chat?.avatar) return resourceUrl(chat.avatar);
  return placeholder;
}
