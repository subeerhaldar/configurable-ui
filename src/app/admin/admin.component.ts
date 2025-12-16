import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { JsonConfigService } from '../services/json-config.service';
import { MockDataGeneratorService } from '../services/mock-data-generator.service';
import { PageConfig } from '../models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mx-auto p-4">
      <h1 class="text-3xl font-bold mb-4">Admin Panel</h1>
      <select (change)="loadPage($event)" class="border border-gray-300 rounded px-3 py-2 mb-4">
        <option value="">Select Page</option>
        <option *ngFor="let page of pages" [value]="page">{{ page }}</option>
      </select>
      <div class="mb-4">
        <button (click)="generateTestData()" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mr-2">Generate Test Data</button>
        <button (click)="togglePreview()" class="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 mr-2">{{ showPreview ? 'Hide' : 'Show' }} Preview</button>
        <button (click)="save()" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
      </div>
      <textarea [formControl]="jsonControl" rows="20" cols="80" class="border border-gray-300 rounded px-3 py-2 w-full font-mono text-sm mb-4"></textarea>
      <div *ngIf="showPreview" class="border border-gray-300 rounded p-4 bg-gray-50">
        <h2 class="text-xl font-semibold mb-2">Preview</h2>
        <p class="text-sm text-gray-600 mb-4">Note: Preview shows the current JSON. Save first to persist changes.</p>
        <!-- For full preview, would need to embed PageRenderer, but for now, just show JSON -->
        <pre class="bg-white p-4 rounded text-sm overflow-auto">{{ jsonControl.value }}</pre>
      </div>
    </div>
  `
})
export class AdminComponent implements OnInit {
  pages: string[] = [];
  selectedPage = '';
  jsonControl = new FormControl('');
  showPreview = false;

  private jsonService = inject(JsonConfigService);
  private mockService = inject(MockDataGeneratorService);

  async ngOnInit() {
    this.pages = await this.jsonService.loadPagesList();
  }

  async loadPage(event: any) {
    this.selectedPage = event.target.value;
    const config = await this.jsonService.loadPageConfig(this.selectedPage);
    if (config) {
      this.jsonControl.setValue(JSON.stringify(config, null, 2));
    }
  }

  save() {
    if (!this.selectedPage) {
      alert('Please select a page first');
      return;
    }
    try {
      const config = JSON.parse(this.jsonControl.value || '');
      this.jsonService.updatePageConfig(this.selectedPage, config);
      alert('Configuration saved successfully!');
    } catch (e) {
      alert('Invalid JSON: ' + e);
    }
  }

  generateTestData() {
    if (!this.selectedPage) {
      alert('Please select a page first');
      return;
    }
    this.jsonService.loadPageConfig(this.selectedPage).then(config => {
      if (config) {
        const allControls = config.sections.flatMap(s => s.controls);
        const mockData = this.mockService.generateMockData(allControls);
        // Populate the form with mock data - but since it's JSON editor, perhaps show in textarea
        alert('Mock data generated: ' + JSON.stringify(mockData, null, 2));
      }
    });
  }

  togglePreview() {
    this.showPreview = !this.showPreview;
  }
}