import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ValoricAppService } from '../services/valoric-app.service';
import { ValoricNodeComponent } from './valoric-node.component';
import { BuilderPanelComponent } from './builder-panel.component';
import { RulerCanvasComponent } from './ruler-canvas.component';
import { PageExplorerComponent } from './page-explorer.component';

@Component({
  selector: 'app-builder-view',
  imports: [
    CommonModule,
    FormsModule,
    ValoricNodeComponent,
    BuilderPanelComponent,
    RulerCanvasComponent,
    PageExplorerComponent,
  ],
  template: `
    <div class="builder-view" [class.transitioning]="svc.transitioning()">
      <!-- Top bar -->
      <header class="builder-topbar">
        <button class="back-btn" (click)="svc.backToShowcase()">← Home</button>
        <div class="builder-title">
          <span class="title-name">{{ svc.activeDemo() ? svc.activeDemo()!.name : 'CMS' }}</span>
          @if (svc.activeDemo(); as demo) {
            <span class="demo-badge">{{ demo.archetype }}</span>
          }
        </div>
        <div class="topbar-spacer"></div>
        <div class="mode-switch">
          <span class="mode-indicator" [class.mode-right]="svc.viewMode() === 'preview'"></span>
          <button class="mode-switch-btn" [class.mode-active]="svc.viewMode() === 'edit'" (click)="svc.viewMode.set('edit')">✎ Edit</button>
          <button class="mode-switch-btn" [class.mode-active]="svc.viewMode() === 'preview'" (click)="svc.viewMode.set('preview')">◉ Preview</button>
        </div>
        <div class="topbar-actions">
          <button class="action-btn-icon" (click)="svc.undo()" [disabled]="!svc.canUndo()" title="Undo">↩</button>
          <button class="action-btn-icon" (click)="svc.redo()" [disabled]="!svc.canRedo()" title="Redo">↪</button>
          <div class="device-switcher">
            @for (preset of svc.devicePresets; track preset.label) {
              <button class="device-btn" [class.device-active]="svc.deviceWidth() === preset.width" (click)="svc.setDevice(preset.width)" [title]="preset.label">
                @switch (preset.label) {
                  @case ('Desktop') { <span>▣</span> }
                  @case ('Tablet') { <span>▭</span> }
                  @default { <span>▯</span> }
                }
              </button>
            }
          </div>
          <button class="action-btn" (click)="svc.copyLink()" [title]="svc.copiedLink() ? 'Copied!' : 'Copy shareable link'">{{ svc.copiedLink() ? '✓ Link copied' : '⇗ Share' }}</button>
          <span class="status-pill">{{ svc.statusText() }}</span>
          <button class="action-btn action-btn-accent" (click)="svc.exportHTML()">Export</button>
        </div>
      </header>

      <!-- Horizontal page explorer -->
      <app-page-explorer
        [generations]="svc.generations()"
        [activeId]="svc.activeGenerationId()"
        (load)="svc.loadGeneration($event)"
        (remove)="svc.removeGeneration($event)"
      />

      <!-- Body: side panel + canvas -->
      <div class="builder-body">
        @if (svc.viewMode() === 'edit') {
          @if (svc.currentApp(); as app) {
            <app-builder-panel [app]="app" [selectedId]="svc.selectedId()" (mutate)="svc.handleMutate($event)" (select)="svc.handleSelect($event)" />
          }
        }

        @if (svc.viewMode() === 'edit') {
          <app-ruler-canvas [unit]="50" [zoom]="1">
            <div class="builder-canvas-wrap" data-edit="true">
              @if (svc.currentApp()) {
                <div class="canvas-hint"><span>Click to edit · ⌘Z undo · ⌘⇧Z redo · Del remove</span></div>
              }
              <div class="device-frame" [style.width.px]="svc.deviceWidth()">
                <div class="builder-canvas">
                  @if (svc.currentApp() && svc.rt(); as rt) {
                    <app-valoric-node
                      [node]="svc.currentApp()!.root"
                      [rt]="rt"
                      [editMode]="true"
                      [selectedId]="svc.selectedId()"
                      [hoveredId]="svc.hoveredId()"
                      [nodeId]="svc.currentApp()!.root.id"
                      (select)="svc.handleSelect($event)"
                      (hover)="svc.handleSelect($event)"
                      (textEdit)="svc.onTextEdit($event.nodeId, $event.text)"
                    />
                  } @else {
                    <div class="canvas-empty">
                      <!-- Binary choice: describe vs template -->
                      @switch (emptyStateMode()) {
                        @case ('choose') {
                          <div class="empty-choose">
                            <div class="empty-choose-icon">◇</div>
                            <p class="empty-choose-title">Start building</p>
                            <p class="empty-choose-sub">Describe something new, or start from a template.</p>
                            <div class="empty-choice-cards">
                              <button class="empty-choice-card" (click)="emptyStateMode.set('describe')">
                                <span class="choice-icon">✎</span>
                                <span class="choice-label">Describe a page</span>
                                <span class="choice-desc">Type a sentence, get a page. Fully custom.</span>
                                <span class="choice-cta">Start describing →</span>
                              </button>
                              <button class="empty-choice-card" (click)="emptyStateMode.set('template')">
                                <span class="choice-icon">▦</span>
                                <span class="choice-label">Use a template</span>
                                <span class="choice-desc">Start from a curated example. Edit anything.</span>
                                <span class="choice-cta">Browse templates →</span>
                              </button>
                            </div>
                          </div>
                        }
                        @case ('describe') {
                          <div class="empty-describe">
                            <button class="empty-back" (click)="emptyStateMode.set('choose')">← Back</button>
                            <div class="empty-choose-icon">✎</div>
                            <p class="empty-choose-title">Describe your page</p>
                            <p class="empty-choose-sub">What do you want to build? Be specific.</p>
                            <div class="cms-intent-wrap">
                              <input
                                [ngModel]="svc.intent()"
                                (ngModelChange)="svc.intent.set($event)"
                                (keydown.enter)="svc.onSubmit()"
                                class="cms-intent-input"
                                [placeholder]="svc.activePlaceholder()"
                                [disabled]="svc.generating()"
                              />
                              <button class="cms-intent-btn" [disabled]="!svc.intent().trim() || svc.generating()" (click)="svc.onSubmit()">
                                {{ svc.generating() ? '···' : 'Generate →' }}
                              </button>
                            </div>
                          </div>
                        }
                        @case ('template') {
                          <div class="empty-template">
                            <button class="empty-back" (click)="emptyStateMode.set('choose')">← Back</button>
                            <div class="empty-choose-icon">▦</div>
                            <p class="empty-choose-title">Choose a template</p>
                            <p class="empty-choose-sub">Click any to load it into the editor.</p>
                            <div class="empty-template-grid">
                              @for (demo of svc.demos; track demo.id) {
                                <button class="template-card" (click)="selectDemo(demo.id)">
                                  <div class="template-card-preview">
                                    <div class="template-mini-lines">
                                      <div class="tmpl-line tmpl-line-lg"></div>
                                      <div class="tmpl-line tmpl-line-sm"></div>
                                      <div class="tmpl-line tmpl-line-xs"></div>
                                    </div>
                                  </div>
                                  <div class="template-card-meta">
                                    <span class="template-card-name">{{ demo.name }}</span>
                                    <span class="template-card-archetype">{{ demo.archetype }}</span>
                                  </div>
                                </button>
                              }
                            </div>
                          </div>
                        }
                      }
                    </div>
                  }
                </div>
              </div>
            </div>
          </app-ruler-canvas>
        } @else {
          <div class="builder-canvas-wrap preview-full">
            <div class="device-frame" [style.width.px]="svc.deviceWidth()">
              <div class="builder-canvas">
                @if (svc.currentApp() && svc.rt(); as rt) {
                  <app-valoric-node
                    [node]="svc.currentApp()!.root"
                    [rt]="rt"
                    [editMode]="false"
                    [selectedId]="null"
                    [hoveredId]="null"
                    [nodeId]="svc.currentApp()!.root.id"
                    (select)="svc.handleSelect($event)"
                    (hover)="svc.handleSelect($event)"
                    (textEdit)="svc.onTextEdit($event.nodeId, $event.text)"
                  />
                } @else {
                  <div class="canvas-empty">
                    <div class="canvas-empty-icon">◇</div>
                    <p class="canvas-empty-title">No page loaded</p>
                    <p class="canvas-empty-sub">Type a sentence and hit generate, or pick a demo above.</p>
                  </div>
                }
              </div>
            </div>
          </div>
        }
      </div>

      <!-- Export overlay -->
      @if (svc.showExport()) {
        <div class="export-overlay" (click)="svc.closeExport()">
          <div class="export-modal" (click)="$event.stopPropagation()">
            <div class="export-header">
              <div class="export-title"><span class="export-icon">◇</span><span>Static HTML Export</span></div>
              <button class="export-close" (click)="svc.closeExport()">×</button>
            </div>
            @if (svc.exportStats(); as stats) {
              <div class="export-stats">
                <div class="export-stat"><span class="export-stat-num">{{ stats.nodes }}</span><span class="export-stat-label">nodes</span></div>
                <div class="export-stat"><span class="export-stat-num">{{ stats.cells }}</span><span class="export-stat-label">cells</span></div>
                <div class="export-stat"><span class="export-stat-num">{{ stats.edges }}</span><span class="export-stat-label">edges</span></div>
                <div class="export-stat"><span class="export-stat-num">{{ stats.slots }}</span><span class="export-stat-label">slots</span></div>
                <div class="export-stat"><span class="export-stat-num">{{ svc.formatBytes(stats.bytes) }}</span><span class="export-stat-label">self-contained</span></div>
              </div>
            }
            <div class="export-code-wrap">
              <div class="export-code-header">
                <span class="export-filename">index.html</span>
                <span class="export-note">IR → HTML. No runtime. No JS.</span>
              </div>
              <pre class="export-code"><code>{{ svc.exportedHtml().slice(0, 6000) }}{{ svc.exportedHtml().length > 6000 ? '\n…' : '' }}</code></pre>
            </div>
            <div class="export-actions">
              <button class="export-btn export-btn-primary" (click)="svc.downloadHTML()">↓ Download .html</button>
              <button class="export-btn" (click)="svc.copyExport()">{{ svc.copyState() }}</button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class BuilderViewComponent {
  protected svc = inject(ValoricAppService);
  emptyStateMode = signal<'choose' | 'describe' | 'template'>('choose');

  selectDemo(id: string) {
    const demo = this.svc.demos.find((d) => d.id === id);
    if (demo) this.svc.loadDemo(demo);
  }
}
