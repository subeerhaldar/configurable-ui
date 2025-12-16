import { Injectable } from '@angular/core';
import { ControlConfig, ControlType } from '../models';

@Injectable({
  providedIn: 'root'
})
export class MockDataGeneratorService {
  generateMockData(controls: ControlConfig[]): any {
    const data: any = {};
    for (const control of controls) {
      data[control.id] = this.generateForControl(control);
    }
    return data;
  }

  private generateForControl(control: ControlConfig): any {
    switch (control.type) {
      case ControlType.Text:
      case ControlType.Textarea:
        return `Sample ${control.label || 'text'}`;
      case ControlType.Number:
        return Math.floor(Math.random() * 100) + 1;
      case ControlType.Email:
        return 'test@example.com';
      case ControlType.Password:
        return 'password123';
      case ControlType.Dropdown:
      case ControlType.Radio:
        return control.options && control.options.length > 0 ? control.options[0].value : null;
      case ControlType.Multiselect:
        return control.options && control.options.length > 0 ? [control.options[0].value] : [];
      case ControlType.Checkbox:
      case ControlType.Toggle:
        return Math.random() > 0.5;
      case ControlType.Date:
        return new Date().toISOString().split('T')[0];
      case ControlType.File:
        return null;
      case ControlType.Label:
        return null;
      case ControlType.Questionnaire:
        return {};
      default:
        return null;
    }
  }
}