import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { ControlConfig, ControlType } from '../models';

@Component({
  selector: 'app-control-renderer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div *ngIf="isVisible()" [ngClass]="control.cssClass" class="mb-4">
      <label *ngIf="control.label && control.type !== ControlType.Label" class="block text-sm font-medium text-gray-700 mb-1">{{ control.label }}</label>
      <div [ngSwitch]="control.type">
        <input *ngSwitchCase="ControlType.Text" type="text" [formControl]="formControl" [placeholder]="control.placeholder" class="border border-gray-300 rounded px-3 py-2 w-full">
        <input *ngSwitchCase="ControlType.Number" type="number" [formControl]="formControl" [placeholder]="control.placeholder" class="border border-gray-300 rounded px-3 py-2 w-full">
        <input *ngSwitchCase="ControlType.Email" type="email" [formControl]="formControl" [placeholder]="control.placeholder" class="border border-gray-300 rounded px-3 py-2 w-full">
        <input *ngSwitchCase="ControlType.Password" type="password" [formControl]="formControl" [placeholder]="control.placeholder" class="border border-gray-300 rounded px-3 py-2 w-full">
        <textarea *ngSwitchCase="ControlType.Textarea" [formControl]="formControl" [placeholder]="control.placeholder" class="border border-gray-300 rounded px-3 py-2 w-full h-24"></textarea>
        <select *ngSwitchCase="ControlType.Dropdown" [formControl]="formControl" class="border border-gray-300 rounded px-3 py-2 w-full">
          <option value="">{{ control.placeholder || 'Select' }}</option>
          <option *ngFor="let opt of control.options" [value]="opt.value">{{ opt.label }}</option>
        </select>
        <select *ngSwitchCase="ControlType.Multiselect" multiple [formControl]="formControl" class="border border-gray-300 rounded px-3 py-2 w-full h-24">
          <option *ngFor="let opt of control.options" [value]="opt.value">{{ opt.label }}</option>
        </select>
        <label *ngSwitchCase="ControlType.Checkbox" class="flex items-center">
          <input type="checkbox" [formControl]="formControl" class="mr-2"> {{ control.label }}
        </label>
        <div *ngSwitchCase="ControlType.Radio" class="space-y-2">
          <label *ngFor="let opt of control.options" class="flex items-center">
            <input type="radio" [formControl]="formControl" [value]="opt.value" class="mr-2"> {{ opt.label }}
          </label>
        </div>
        <label *ngSwitchCase="ControlType.Toggle" class="flex items-center">
          <input type="checkbox" [formControl]="formControl" class="mr-2"> {{ control.label }}
        </label>
        <input *ngSwitchCase="ControlType.Date" type="date" [formControl]="formControl" class="border border-gray-300 rounded px-3 py-2 w-full">
        <input *ngSwitchCase="ControlType.File" type="file" [formControl]="formControl" class="border border-gray-300 rounded px-3 py-2 w-full">
        <span *ngSwitchCase="ControlType.Label" class="text-gray-700">{{ control.label }}</span>
        <div *ngSwitchCase="ControlType.Questionnaire" class="space-y-2">
          <label *ngFor="let item of control.options" class="flex items-center">
            <input type="checkbox" [formControl]="getSubControl(item.value)" class="mr-2"> {{ item.label }}
          </label>
        </div>
      </div>
      <small *ngIf="control.helpText" class="text-gray-500 text-xs mt-1 block">{{ control.helpText }}</small>
    </div>
  `
})
export class ControlRendererComponent {
  @Input() control!: ControlConfig;
  @Input() formGroup!: FormGroup;
  @Input() controlStates!: Map<string, { visible: boolean; enabled: boolean }>;

  ControlType = ControlType;

  get formControl(): FormControl {
    return this.formGroup.get(this.control.id) as FormControl;
  }

  isVisible(): boolean {
    return this.controlStates.get(this.control.id)?.visible ?? true;
  }

  getSubControl(key: string): FormControl {
    // For questionnaire, assume nested form group
    const group = this.formGroup.get(this.control.id) as FormGroup;
    return group?.get(key) as FormControl || new FormControl();
  }
}