import Block from "@/framework/Block";
import { validateField } from "@/utils/validation";
import { onLocale, text } from "@/locale";
import styles from "./Input.module.sass";

const eyeOpen = [
  '<svg viewBox="0 0 24 24" aria-hidden="true">',
  '<path fill="none" stroke="currentColor" stroke-width="1.8"',
  ' stroke-linecap="round" stroke-linejoin="round"',
  ' d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/>',
  '<circle cx="12" cy="12" r="2.6" fill="none"',
  ' stroke="currentColor" stroke-width="1.8"/>',
  "</svg>",
].join("");

const eyeShut = [
  '<svg viewBox="0 0 24 24" aria-hidden="true">',
  '<path fill="none" stroke="currentColor" stroke-width="1.8"',
  ' stroke-linecap="round" stroke-linejoin="round"',
  ' d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/>',
  '<circle cx="12" cy="12" r="2.6" fill="none"',
  ' stroke="currentColor" stroke-width="1.8"/>',
  '<path fill="none" stroke="currentColor" stroke-width="1.8"',
  ' stroke-linecap="round" d="M4 20 20 4"/>',
  "</svg>",
].join("");

interface InputProps {
  label?: string;
  type?: string;
  fieldType?: string;
  secret?: boolean;
  revealLabel?: string;
  revealIcon?: string;
  name: string;
  placeholder?: string;
  value?: string;
  className?: string;
  required?: boolean;
  ariaLabel?: string;
  onChange?: (e: Event) => void;
  onInput?: (e: Event) => void;
  styles?: Record<string, string>;
  events?: Record<string, (e: Event) => void>;
}

export class Input extends Block<InputProps> {
  private errorElement: HTMLElement | null = null;

  private revealing = false;

  constructor(props: InputProps) {
    const secret = props.type === "password";
    super("label", {
      ...props,
      fieldType: props.type || "text",
      secret,
      revealLabel: text().showPassword,
      revealIcon: eyeOpen,
      styles: props.styles || styles,
      events: {
        ...props.events,
        change: (e: Event) => {
          props.onChange?.(e);
        },
        input: (e: Event) => {
          props.onInput?.(e);
        },
        mousedown: (e: Event) => {
          this.keepFocus(e);
        },
        click: (e: Event) => {
          this.toggleSecret(e);
        },
        focusout: (e: Event) => {
          this.handleBlur(e);
          props.events?.blur?.(e);
        },
      },
    });
    if (secret) {
      onLocale(() => this.syncRevealLabel());
    }
  }

  private syncRevealLabel(): void {
    const input = this.element?.querySelector("input");
    const value = input instanceof HTMLInputElement ? input.value : this.props.value;
    const shown = input instanceof HTMLInputElement && input.type === "text";
    this.setProps({
      value,
      revealLabel: shown ? text().hidePassword : text().showPassword,
    });
  }

  protected init(): void {
    super.init();
    this.errorElement = this.element?.querySelector(`.${styles.error}`) as HTMLElement | null;
  }

  private keepFocus(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest("[data-action='reveal']")) {
      event.preventDefault();
    }
  }

  private toggleSecret(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (!this.props.secret || !target?.closest("[data-action='reveal']")) return;
    event.preventDefault();
    const input = this.element?.querySelector("input");
    if (!(input instanceof HTMLInputElement)) return;
    const { value } = input;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const shown = input.type === "password";
    const errorNode = this.element?.querySelector(`.${styles.error}`);
    const error =
      errorNode instanceof HTMLElement && errorNode.style.display === "block"
        ? errorNode.textContent || ""
        : "";
    this.revealing = true;
    this.setProps({
      value,
      fieldType: shown ? "text" : "password",
      revealLabel: shown ? text().hidePassword : text().showPassword,
      revealIcon: shown ? eyeShut : eyeOpen,
    });
    const next = this.element?.querySelector("input");
    if (next instanceof HTMLInputElement) {
      next.focus();
      if (next.type === "text" && start !== null && end !== null) {
        next.setSelectionRange(start, end);
      }
    }
    if (error) this.showError(error);
    this.revealing = false;
  }

  private handleBlur(e: Event): void {
    if (this.revealing) return;
    const input = e.target as HTMLInputElement;
    if (!input.value.trim()) {
      this.showError();
      return;
    }

    const { error } = validateField(input.name, input.value);
    this.showError(error);
  }

  public hasError(): boolean {
    return this.errorElement?.style.display === "block";
  }

  public validate(): { isValid: boolean; error?: string } {
    const input = this.element?.querySelector("input") as HTMLInputElement;
    if (!input) return { isValid: false, error: "Input not found" };
    const { isValid, error } = validateField(input.name, input.value);
    this.showError(error);
    return { isValid, error };
  }

  private showError(error?: string): void {
    const input = this.element?.querySelector("input") as HTMLInputElement;
    if (input?.name === "message") return;

    const root = this.element;
    if (!root || !this.errorElement || !root.contains(this.errorElement)) {
      this.errorElement = root?.querySelector(
        `.${(this.props.styles || styles).error}`
      ) as HTMLElement | null;
    }
    if (this.errorElement) {
      this.errorElement.textContent = error || "";
      this.errorElement.style.display = error ? "block" : "none";
    }
  }

  override render() {
    return `
      <label class="{{styles.label}}">
        {{#if label}}
          <span class="{{styles.labelText}}">{{label}}</span>
        {{/if}}
        {{#if secret}}
          <span class="{{styles.secret}}">
            <input
              type="{{fieldType}}"
              name="{{name}}"
              placeholder="{{placeholder}}"
              value="{{value}}"
              class="{{styles.input}} {{styles.secretInput}} {{className}}"
              {{#if required}}required{{/if}}
              {{#if ariaLabel}}aria-label="{{ariaLabel}}"{{/if}}
            />
            <button
              type="button"
              class="{{styles.reveal}}"
              data-action="reveal"
              aria-label="{{revealLabel}}"
            >
              {{{revealIcon}}}
            </button>
          </span>
        {{else}}
          <input
            type="{{fieldType}}"
            name="{{name}}"
            placeholder="{{placeholder}}"
            value="{{value}}"
            class="{{styles.input}} {{className}}"
            {{#if required}}required{{/if}}
            {{#if ariaLabel}}aria-label="{{ariaLabel}}"{{/if}}
          />
        {{/if}}
        <span class="{{styles.error}}" style="display: none; color: red; font-size: 12px;"></span>
      </label>
    `;
  }
}
