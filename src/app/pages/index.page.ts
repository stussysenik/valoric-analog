import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { demos } from '@valoric/kernel/demos';
import { PipelineVisualizationComponent } from '../components/pipeline-visualization.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, PipelineVisualizationComponent],
  template: `
    <div class="landing">
      <!-- Hero -->
      <header class="landing-hero">
        <div class="hero-brand">
          <span class="brand-mark">◇</span>
          <span class="brand-name">Valoric</span>
        </div>
        <h1 class="hero-title">
          Type a sentence.<br />
          <span class="hero-title-accent">Get a page. Every pixel intentional.</span>
        </h1>
        <p class="hero-sub">
          Describe the page you need. A typed compiler turns intent into a
          structured document model, evaluates it, and renders a live page —
          or exports static HTML with zero runtime.
        </p>

        <div class="hero-cta-group">
          <a routerLink="/cms" class="hero-cta">
            <span class="cta-label">Enter the CMS</span>
            <span class="cta-arrow">→</span>
          </a>
          <a routerLink="/apps" class="hero-cta hero-cta-secondary">
            <span class="cta-label">View Generated Apps</span>
            <span class="cta-arrow">→</span>
          </a>
        </div>

        <div class="hero-proof">
          <span class="proof-pill">⚡ sub-second</span>
          <span class="proof-dot">·</span>
          <span class="proof-pill">typed IR</span>
          <span class="proof-dot">·</span>
          <span class="proof-pill">SSG export</span>
          <span class="proof-dot">·</span>
          <span class="proof-pill">zero runtime</span>
          <span class="proof-dot">·</span>
          <span class="proof-pill">pixel-precise</span>
        </div>
      </header>

      <!-- Separator -->
      <div class="section-divider">
        <span class="divider-line"></span>
        <span class="divider-label">or explore first</span>
        <span class="divider-line"></span>
      </div>

      <!-- Pipeline Visualization -->
      <section class="landing-section">
        <div class="section-header">
          <h2 class="section-title">The Pipeline</h2>
          <p class="section-sub">Five stages from sentence to page. Deterministic. No LLM required.</p>
        </div>
        <div class="pipeline-container">
          <app-pipeline-visualization [intent]="pipelineIntent()" />
        </div>
      </section>

      <!-- Featured Demo -->
      <section class="landing-section">
        <div class="section-header">
          <h2 class="section-title">Featured Demo</h2>
          <p class="section-sub">Axiom — a reference page where every pixel earns its place.</p>
        </div>
        <a routerLink="/cms" [queryParams]="{ demo: 'axiom' }" class="demo-card">
          <div class="demo-preview">
            <div class="mini-page">
              <div class="mini-hero-block">
                <div class="mini-line mini-line-lg" style="width:58%"></div>
                <div class="mini-line mini-line-sm" style="width:40%"></div>
                <div class="mini-hero-cta"></div>
              </div>
              <div class="mini-feature-grid">
                @for (n of [1,2,3,4,5,6]; track n) {
                  <div class="mini-feature">
                    <div class="mini-feature-dot"></div>
                    <div class="mini-feature-text">
                      <div class="mini-line mini-line-xs"></div>
                      <div class="mini-line mini-line-xs mini-line-fade"></div>
                    </div>
                  </div>
                }
              </div>
            </div>
            <div class="card-overlay"><span class="card-cta">Open in CMS →</span></div>
          </div>
          <div class="demo-meta">
            <span class="demo-name">Axiom</span>
            <span class="demo-archetype">saas</span>
          </div>
        </a>
      </section>

      <!-- All Demos -->
      <section class="landing-section">
        <div class="section-header">
          <h2 class="section-title">All Demos</h2>
          <p class="section-sub">Click any to open it in the CMS and start editing.</p>
        </div>
        <div class="demo-grid">
          @for (demo of demos; track demo.id) {
            <a routerLink="/cms" [queryParams]="{ demo: demo.id }" class="demo-card demo-card-sm">
              <div class="demo-preview demo-preview-sm">
                <div class="mini-page mini-page-sm">
                  <div class="mini-hero-block">
                    <div class="mini-line mini-line-lg" style="width:50%"></div>
                    <div class="mini-line mini-line-sm" style="width:60%"></div>
                  </div>
                  <div class="mini-archive-items">
                    @for (n of [1,2,3]; track n) {
                      <div class="mini-line mini-line-xs"></div>
                    }
                  </div>
                </div>
              </div>
              <div class="demo-meta">
                <span class="demo-name">{{ demo.name }}</span>
                <span class="demo-archetype">{{ demo.archetype }}</span>
              </div>
            </a>
          }
        </div>
      </section>

      <!-- Footer -->
      <footer class="landing-footer">
        <span>Generative web builder</span>
        <span class="dot">·</span>
        <span>Intent → IR → page</span>
        <span class="dot">·</span>
        <span>Open substrate</span>
      </footer>
    </div>
  `,
})
export default class Home {
  protected readonly demos = demos;

  protected pipelineIntent = signal(
    'a product studio called Axiom with typed IR, compile-time fold, edge wiring, role semantics',
  );
}
