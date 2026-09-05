import {
  Component,
  inject,
  input,
  output,
  ViewChild,
  type ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import type { App } from '@valoric/kernel/ir';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  streaming?: boolean;
}

@Component({
  selector: 'app-ai-chat-panel',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="ai-chat">
      <div class="chat-header">
        <span class="chat-title">AI Edit</span>
        @if (messages.length > 0) {
          <button class="chat-clear" (click)="clearChat()" title="Clear">×</button>
        }
      </div>

      @if (messages.length === 0) {
        <div class="chat-quick">
          <span class="quick-label">Quick edits</span>
          <div class="quick-grid">
            @for (action of quickActions; track action.label) {
              <button class="quick-btn" (click)="send(action.prompt)">{{ action.label }}</button>
            }
          </div>
        </div>
      }

      <div #chatRef class="chat-messages">
        @for (msg of messages; track $index) {
          <div class="chat-msg" [class]="msg.role === 'user' ? 'chat-user' : 'chat-assistant'">
            <span class="msg-role">{{ msg.role === 'user' ? 'You' : 'AI' }}</span>
            <span class="msg-text">{{ msg.content }}@if (msg.streaming) {<span class="stream-cursor">|</span>}</span>
          </div>
        }
        @if (loading) {
          <div class="chat-msg chat-assistant">
            <span class="msg-role">AI</span>
            <span class="msg-typing"><span></span><span></span><span></span></span>
          </div>
        }
      </div>

      <form class="chat-input" (submit)="send(); $event.preventDefault()">
        <input
          class="chat-input-field"
          [(ngModel)]="input"
          name="chatInput"
          placeholder="Describe what to change…"
          [disabled]="loading"
        />
        <button class="chat-send" [disabled]="!input.trim() || loading" type="submit">→</button>
      </form>
    </div>
  `,
})
export class AIChatPanelComponent {
  app = input.required<App>();
  selectedId = input<string | null>(null);

  mutate = output<App>();
  select = output<string | null>();

  messages: ChatMessage[] = [];
  input = '';
  loading = false;

  @ViewChild('chatRef') chatRef!: ElementRef<HTMLElement>;

  quickActions = [
    { label: 'Add pricing section', prompt: 'add pricing section' },
    { label: 'Make it minimal', prompt: 'make it minimal' },
    { label: 'Add testimonials', prompt: 'add testimonials' },
    { label: 'Add footer', prompt: 'add footer' },
    { label: 'Improve hero', prompt: 'improve hero' },
    { label: 'Add contact form', prompt: 'add contact form' },
    { label: 'Add features', prompt: 'add features section' },
    { label: 'Make spacious', prompt: 'make it more spacious' },
  ];

  private http = inject(HttpClient);

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = this.chatRef?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }

  clearChat(): void {
    this.messages = [];
  }

  send(message?: string): void {
    const text = message || this.input.trim();
    if (!text || this.loading) return;

    this.messages.push({ role: 'user', content: text });
    this.input = '';
    this.loading = true;
    this.scrollToBottom();

    this.messages.push({ role: 'assistant', content: '', streaming: true });
    this.scrollToBottom();

    this.http
      .post<{ app: App; reply: string; mode: string }>('/api/edit', {
        app: this.app(),
        instruction: text,
        selectedId: this.selectedId(),
      })
      .subscribe({
        next: (result) => {
          if (result.app) this.mutate.emit(result.app);
          const words = (result.reply || 'Done').split(' ');
          let i = 0;
          const streamInterval = setInterval(() => {
            if (i < words.length) {
              const partial = words.slice(0, i + 1).join(' ');
              const existing = this.messages.find(
                (m) => m.role === 'assistant' && m.streaming,
              );
              if (existing) existing.content = partial;
              i++;
              this.scrollToBottom();
            } else {
              clearInterval(streamInterval);
              const last = this.messages.find((m) => m.streaming);
              if (last) delete last.streaming;
              this.loading = false;
            }
          }, 40);
        },
        error: () => {
          const last = this.messages.find((m) => m.streaming);
          if (last) {
            last.content = "Sorry, couldn't reach the edit service. Try again.";
            delete last.streaming;
          }
          this.loading = false;
        },
      });
  }
}
