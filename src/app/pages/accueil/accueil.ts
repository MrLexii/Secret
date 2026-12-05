import { Component, inject } from '@angular/core';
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
  discovery = inject(DiscoveryService);
}