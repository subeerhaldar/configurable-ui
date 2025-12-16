import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Action } from '../models';

@Injectable({
  providedIn: 'root'
})
export class RuleEvaluationService {
  evaluateCondition(condition: string, data: any): boolean {
    // Simple condition evaluator for demo
    // Supports ==, !=, <, >, <=, >=
    const operators = ['==', '!=', '<=', '>=', '<', '>'];
    let operator = '';
    let left = '';
    let right = '';

    for (const op of operators) {
      if (condition.includes(op)) {
        operator = op;
        [left, right] = condition.split(op);
        break;
      }
    }

    if (!operator) return false;

    left = left.trim();
    right = right.trim().replace(/^['"]|['"]$/g, ''); // remove quotes

    const leftValue = this.getValue(data, left);
    const rightValue = isNaN(Number(right)) ? right : Number(right);

    switch (operator) {
      case '==': return leftValue == rightValue;
      case '!=': return leftValue != rightValue;
      case '<': return leftValue < rightValue;
      case '>': return leftValue > rightValue;
      case '<=': return leftValue <= rightValue;
      case '>=': return leftValue >= rightValue;
      default: return false;
    }
  }

  private getValue(data: any, path: string): any {
    return path.split('.').reduce((obj, key) => obj?.[key], data);
  }

  applyActions(actions: Action[], formGroup: FormGroup, controlStates: Map<string, { visible: boolean; enabled: boolean }>): void {
    for (const action of actions) {
      const control = formGroup.get(action.target);
      const state = controlStates.get(action.target) || { visible: true, enabled: true };

      switch (action.type) {
        case 'show':
          state.visible = true;
          break;
        case 'hide':
          state.visible = false;
          break;
        case 'enable':
          state.enabled = true;
          control?.enable();
          break;
        case 'disable':
          state.enabled = false;
          control?.disable();
          break;
        case 'setValue':
          control?.setValue(action.value);
          break;
        case 'setOptions':
          // For now, assume options are static, but could update if dynamic
          break;
        case 'setValidation':
          // Update validation
          break;
      }

      controlStates.set(action.target, state);
    }
  }
}