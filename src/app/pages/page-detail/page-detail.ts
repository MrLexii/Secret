import { Component, computed, effect, inject, input, untracked } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PAGES } from '../../pages-data';
import { DiscoveryService } from '../../discovery.service';
import { OrigamiFond } from '../../shared/origami-fond/origami-fond';

@Component({
  selector: 'app-page-detail',
  imports: [RouterLink, OrigamiFond],
  templateUrl: './page-detail.html',
  styleUrl: './page-detail.css'
})
export class PageDetail {
  id = input<string>();
  page = computed(() => PAGES.find(p => p.id === this.id()));
  numero = computed(() => {
    const i = PAGES.findIndex(p => p.id === this.id());
    return (i + 1).toString().padStart(2, '0');
  });
  total = PAGES.length;
  graduations = Array.from({ length: 60 }, (_, i) => i);

  poussieres = Array.from({ length: 28 }, () => ({
    left: Math.random() * 100,
    taille: 2 + Math.random() * 3,
    delay: -Math.random() * 30,
    duree: 18 + Math.random() * 18,
    derive: (Math.random() - 0.5) * 80
  }));

  private discovery = inject(DiscoveryService);
  private router = inject(Router);

  constructor() {
    effect(() => {
      const p = this.page();
      if (p) untracked(() => this.discovery.discover(p.id));
      else this.router.navigateByUrl('/');
    });
  }
}