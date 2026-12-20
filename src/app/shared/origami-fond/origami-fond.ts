import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, inject } from '@angular/core';
import { DEFS, build, currentModel, renderScene } from './origami-engine';

@Component({
  selector: 'app-origami-fond',
  template: `
    <div class="halo" #halo></div>
    <div class="plis"></div>
    <div class="vignette"></div>
    <canvas #cv></canvas>
  `,
  styles: [`
    :host {
      position: fixed; inset: 0; z-index: 0; display: block; pointer-events: none; overflow: hidden;
      background: linear-gradient(160deg, #0b1020, #1a1633);
      --teinte: #f5c04a;
    }

    /* halo de lumière qui prend la couleur du papier en cours */
    .halo {
      position: absolute; inset: 0; opacity: 1; transition: opacity .8s ease;
      background:
        radial-gradient(ellipse 60% 45% at 50% 48%,
          color-mix(in srgb, var(--teinte) 38%, transparent), transparent 70%),
        radial-gradient(ellipse 90% 70% at 50% 100%,
          color-mix(in srgb, var(--teinte) 14%, transparent), transparent 70%);
    }

    /* patron de plis : carrés avec diagonales, comme une feuille dépliée */
    .plis {
      position: absolute; inset: -10%;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cg fill='none' stroke='white' stroke-opacity='.09' stroke-width='1'%3E%3Crect x='0.5' y='0.5' width='179' height='179'/%3E%3Cpath d='M0 0L180 180M180 0L0 180M90 0V180M0 90H180'/%3E%3C/g%3E%3C/svg%3E");
      background-size: 180px 180px;
      -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, #000 15%, transparent 75%);
      mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, #000 15%, transparent 75%);
      animation: derive 90s linear infinite;
    }
    @keyframes derive { to { transform: translate(180px, 180px); } }

    .vignette {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(4,6,16,.65) 100%);
    }

    canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }

    @media (prefers-reduced-motion: reduce) { .plis { animation: none; } }
  `]
})
export class OrigamiFond implements AfterViewInit, OnDestroy {
  @ViewChild('cv', { static: true }) cv!: ElementRef<HTMLCanvasElement>;
  @ViewChild('halo', { static: true }) halo!: ElementRef<HTMLElement>;

  private zone = inject(NgZone);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private models = DEFS.map(build);
  private raf = 0;
  private timer = 0;
  private ro?: ResizeObserver;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private reduced = false;
  private couleurId = '';

  ngAfterViewInit() {
    const canvas = this.cv.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let t = 0;
    let last = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = r.width;
      this.h = r.height;
      canvas.width = Math.round(this.w * this.dpr);
      canvas.height = Math.round(this.h * this.dpr);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.reduced) this.draw(ctx, this.models[0].holdEnd - 0.5, true);
    };

    const loop = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      t += dt;
      this.draw(ctx, t, false);
      this.raf = requestAnimationFrame(loop);
    };

    resize();
    this.ro = new ResizeObserver(resize);
    this.ro.observe(canvas);

    if (!this.reduced) {
      // l'animation tourne hors d'Angular pour ne pas déclencher de détection de changements
      this.zone.runOutsideAngular(() => { this.raf = requestAnimationFrame(loop); });
    }
  }

  private draw(ctx: CanvasRenderingContext2D, t: number, immediat: boolean) {
    renderScene(ctx as any, this.w, this.h, this.models, t, this.dpr);

    // le halo change de couleur en fondu quand le modèle change
    const def = currentModel(this.models, t);
    if (def.id !== this.couleurId) {
      const premier = this.couleurId === '';
      this.couleurId = def.id;
      const el = this.host.nativeElement;
      if (premier || immediat) {
        el.style.setProperty('--teinte', def.front);
      } else {
        const halo = this.halo.nativeElement;
        halo.style.opacity = '0';
        window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => {
          el.style.setProperty('--teinte', def.front);
          halo.style.opacity = '1';
        }, 800);
      }
    }
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.timer);
    this.ro?.disconnect();
  }
}