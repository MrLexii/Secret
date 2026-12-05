import { Component, computed, effect, inject, input, untracked } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PAGES } from '../../pages-data';
import { DiscoveryService } from '../../discovery.service';

@Component({
  selector: 'app-page-detail',
  imports: [RouterLink],
  templateUrl: './page-detail.html'
})
export class PageDetail {
  id = input<string>();
  page = computed(() => PAGES.find(p => p.id === this.id()));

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