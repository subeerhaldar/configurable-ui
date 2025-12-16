import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { JsonConfigService } from '../services/json-config.service';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="bg-blue-600 p-4">
      <ul class="flex space-x-4">
        <li *ngFor="let pageId of pages()">
          <a [routerLink]="[pageId]" class="text-white hover:text-blue-200">{{ getPageTitle(pageId) }}</a>
        </li>
        <li><a routerLink="/admin" class="text-white hover:text-blue-200">Admin</a></li>
      </ul>
    </nav>
  `
})
export class NavigationComponent implements OnInit {
  pages = signal<string[]>([]);

  private jsonConfig = inject(JsonConfigService);
  private pageTitles = new Map<string, string>();

  async ngOnInit() {
    const pageIds = await this.jsonConfig.loadPagesList();
    this.pages.set(pageIds);
    // Load titles
    for (const id of pageIds) {
      const config = await this.jsonConfig.loadPageConfig(id);
      if (config) {
        this.pageTitles.set(id, config.title);
      }
    }
  }

  getPageTitle(pageId: string): string {
    return this.pageTitles.get(pageId) || pageId;
  }
}