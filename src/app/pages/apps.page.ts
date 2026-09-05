import { Component, type OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface StoredApp {
  id: string;
  name: string;
  archetype: string;
  intent: string;
  created_at: number;
  node_count: number;
  byte_size: number;
  generated_ms: number | null;
}

@Component({
  selector: 'app-apps',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="apps-page">
      <header class="apps-header">
        <a routerLink="/" class="apps-brand">
          <span class="brand-mark">◇</span>
          <span class="brand-name">Valoric</span>
        </a>
        <h1 class="apps-title">Generated Apps</h1>
        <p class="apps-sub">Every page created in this session. Stored locally, exportable as static HTML.</p>
        <a routerLink="/cms" class="apps-cta">+ Create New</a>
      </header>

      @if (loading()) {
        <div class="apps-loading">
          <div class="loading-dot"></div>
          <div class="loading-dot"></div>
          <div class="loading-dot"></div>
        </div>
      } @else if (apps().length === 0) {
        <div class="apps-empty">
          <div class="empty-icon">◇</div>
          <p class="empty-title">No apps yet</p>
          <p class="empty-sub">Create your first page to see it here.</p>
          <a routerLink="/cms" class="apps-cta">Get Started</a>
        </div>
      } @else {
        <div class="apps-grid">
          @for (app of apps(); track app.id) {
            <div class="app-card" (click)="openApp(app)">
              <div class="app-card-header">
                <span class="app-name">{{ app.name }}</span>
                <span class="app-archetype">{{ app.archetype }}</span>
              </div>
              <div class="app-card-body">
                <p class="app-intent">{{ app.intent }}</p>
                <div class="app-meta">
                  <span>{{ app.node_count }} nodes</span>
                  <span class="meta-dot">·</span>
                  <span>{{ formatBytes(app.byte_size) }}</span>
                  <span class="meta-dot">·</span>
                  <span>{{ formatTime(app.created_at) }}</span>
                </div>
              </div>
              <div class="app-card-footer">
                <span class="app-gen-time">{{ app.generated_ms ? app.generated_ms + 'ms' : '' }}</span>
                <button class="app-delete" (click.stop)="deleteApp(app.id)" title="Delete">×</button>
              </div>
            </div>
          }
        </div>
      }

      <footer class="apps-footer">
        <span>{{ apps().length }} app{{ apps().length !== 1 ? 's' : '' }}</span>
        <span class="dot">·</span>
        <span>Valoric v0.1</span>
      </footer>
    </div>
  `,
})
export default class AppsPage implements OnInit {
  private http = inject(HttpClient);

  apps = signal<StoredApp[]>([]);
  loading = signal(true);

  ngOnInit(): void {
    this.loadApps();
  }

  private loadApps(): void {
    this.http.get<StoredApp[]>('/api/apps?limit=100').subscribe({
      next: (data) => this.apps.set(data ?? []),
      error: () => this.apps.set([]),
      complete: () => this.loading.set(false),
    });
  }

  openApp(app: StoredApp): void {
    window.location.href = `/cms?app=${app.id}`;
  }

  deleteApp(id: string): void {
    if (!confirm('Delete this app?')) return;
    this.http.delete(`/api/apps/${id}`).subscribe({
      next: () => this.apps.update((a) => a.filter((x) => x.id !== id)),
      error: () => {},
    });
  }

  formatBytes(bytes: number): string {
    if (!bytes) return '—';
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  formatTime(ts: number): string {
    const diff = Date.now() - ts;
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return new Date(ts).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }
}
