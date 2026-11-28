import { resourceUrl } from "@/config/api";
import { prepareAvatar } from "@/utils/prepareAvatar";
import Block from "@/framework/Block";
import { UserController } from "@/controllers/UserController";
import type { User } from "@/types";

import styles from "./AvatarUpload.module.sass";

interface AvatarUploadProps {
  user?: User;
  styles?: Record<string, string>;
  events?: Record<string, (e: Event) => void>;
}

export class AvatarUpload extends Block<AvatarUploadProps> {
  constructor(props: AvatarUploadProps) {
    super("div", {
      ...props,
      styles,
      events: {
        change: (e: Event) => {
          this.handleFileChange(e);
        },
      },
    });
  }

  private async handleFileChange(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    const isImage = file.type.startsWith("image/") || file.type === "";
    if (!isImage) return;

    const prepared = await prepareAvatar(file);
    if (prepared.size > 5 * 1024 * 1024) return;

    try {
      await UserController.updateAvatar(prepared);
    } catch {
      // Ошибка уже обработана в UserController
    }
  }

  override render() {
    const user = this.props.user || UserController.getCurrentUser();
    const avatar = user && typeof user.avatar === "string" ? user.avatar : "";
    const avatarUrl = avatar ? resourceUrl(avatar) : "/images/avatar-placeholder.svg";

    return `
      <div class="{{styles.avatarUpload}}">
        <label for="avatar-input" class="{{styles.label}}">
          <img
            src="${avatarUrl}"
            alt="Аватар"
            class="{{styles.avatar}}"
          />
          <div class="{{styles.overlay}}">
            <span class="{{styles.text}}">Изменить аватар</span>
          </div>
        </label>
        <input
          type="file"
          id="avatar-input"
          accept="image/*"
          class="{{styles.input}}"
        />
      </div>
    `;
  }
}
