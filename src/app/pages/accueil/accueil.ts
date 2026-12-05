import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PAGES } from '../../pages-data';
import { DiscoveryService } from '../../discovery.service';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil {
  pages = PAGES;
  confettis = Array.from({ length: 22 }, (_, i) => ({
    left: Math.random() * 100,
    delay: -Math.random() * 20,
    duree: 14 + Math.random() * 12,
    taille: 6 + Math.random() * 8,
    couleur: ['#22d3ee', '#a78bfa', '#f472b6', '#fbbf24'][i % 4]
  }));
  discovery = inject(DiscoveryService);
  pourcentage = computed(() => Math.round(this.discovery.count() / PAGES.length * 100));
}