import {
  type AfterViewInit,
  Component,
  type ElementRef,
  Input,
  type OnDestroy,
  ViewChild,
} from '@angular/core';
import Ruler from '@scena/ruler';

@Component({
  selector: 'app-ruler-canvas',
  template: `
    <div #container class="ruler-canvas-wrapper">
      <div class="ruler-corner"></div>
      <div class="ruler-canvas-area">
        <ng-content />
      </div>
    </div>
  `,
})
export class RulerCanvasComponent implements AfterViewInit, OnDestroy {
  @Input() unit = 50;
  @Input() zoom = 1;

  @ViewChild('container', { static: true })
  containerRef!: ElementRef<HTMLElement>;

  private horizontalRuler: {
    scroll: (n: number) => void;
    resize: () => void;
    destroy?: () => void;
  } | null = null;
  private verticalRuler: {
    scroll: (n: number) => void;
    resize: () => void;
    destroy?: () => void;
  } | null = null;

  ngAfterViewInit(): void {
    const host = this.containerRef.nativeElement;
    const rulerContainer = document.createElement('div');
    rulerContainer.style.position = 'absolute';
    rulerContainer.style.top = '0';
    rulerContainer.style.left = '0';
    rulerContainer.style.width = '100%';
    rulerContainer.style.height = '100%';
    rulerContainer.style.pointerEvents = 'none';
    host.appendChild(rulerContainer);

    const hRulerEl = document.createElement('div');
    hRulerEl.style.position = 'absolute';
    hRulerEl.style.top = '0';
    hRulerEl.style.left = '20px';
    hRulerEl.style.right = '0';
    hRulerEl.style.height = '20px';
    hRulerEl.style.pointerEvents = 'auto';
    rulerContainer.appendChild(hRulerEl);
    this.horizontalRuler = new Ruler(hRulerEl, {
      type: 'horizontal',
      unit: this.unit,
      zoom: this.zoom,
      style: { width: '100%', height: '20px' },
    });

    const vRulerEl = document.createElement('div');
    vRulerEl.style.position = 'absolute';
    vRulerEl.style.top = '20px';
    vRulerEl.style.left = '0';
    vRulerEl.style.width = '20px';
    vRulerEl.style.bottom = '0';
    vRulerEl.style.pointerEvents = 'auto';
    rulerContainer.appendChild(vRulerEl);
    this.verticalRuler = new Ruler(vRulerEl, {
      type: 'vertical',
      unit: this.unit,
      zoom: this.zoom,
      style: { width: '20px', height: '100%' },
    });

    const canvasEl = host.querySelector(
      '.ruler-canvas-area',
    ) as HTMLElement | null;
    if (canvasEl) {
      canvasEl.addEventListener('scroll', () => {
        this.horizontalRuler?.scroll(canvasEl.scrollLeft);
        this.verticalRuler?.scroll(canvasEl.scrollTop);
      });
    }
  }

  ngOnDestroy(): void {
    try {
      this.horizontalRuler?.destroy?.();
    } catch {
      /* ruler lib bug: sets null.__CROACT__ */
    }
    try {
      this.verticalRuler?.destroy?.();
    } catch {
      /* ruler lib bug */
    }
  }
}
