import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { SectionConfig } from '../models';
import { ControlRendererComponent } from './control-renderer.component';

@Component({
  selector: 'app-section-renderer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ControlRendererComponent],
  template: `
    <div [ngClass]="section.cssClass" class="mb-6">
      <h2 class="text-2xl font-semibold mb-4" *ngIf="section.title">{{ section.title }}</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <app-control-renderer
          *ngFor="let control of section.controls"
          [control]="control"
          [formGroup]="formGroup"
          [controlStates]="controlStates"
          [ngClass]="control.cssClass">
        </app-control-renderer>
      </div>
    </div>
  `
})
export class SectionRendererComponent {
  @Input() section!: SectionConfig;
  @Input() formGroup!: FormGroup;
  @Input() controlStates!: Map<string, { visible: boolean; enabled: boolean }>;
}