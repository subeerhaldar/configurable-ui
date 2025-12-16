export enum ControlType {
  Text = 'text',
  Number = 'number',
  Email = 'email',
  Password = 'password',
  Textarea = 'textarea',
  Dropdown = 'dropdown',
  Multiselect = 'multiselect',
  Checkbox = 'checkbox',
  Radio = 'radio',
  Toggle = 'toggle',
  Date = 'date',
  File = 'file',
  Label = 'label',
  Questionnaire = 'questionnaire'
}

export interface Option {
  label: string;
  value: any;
}

export interface ValidationRule {
  type: 'required' | 'min' | 'max' | 'minLength' | 'maxLength' | 'pattern' | 'email' | 'custom';
  value?: any;
  message: string;
}

export interface Action {
  type: 'show' | 'hide' | 'enable' | 'disable' | 'setValue' | 'setOptions' | 'setValidation';
  target: string; // control id
  value?: any;
}

export interface Rule {
  condition: string; // e.g., "country == 'India'"
  actions: Action[];
}

export interface ControlConfig {
  id: string;
  type: ControlType;
  label: string;
  placeholder?: string;
  helpText?: string;
  required?: boolean;
  defaultValue?: any;
  validation?: ValidationRule[];
  options?: Option[];
  cssClass?: string;
  enabled?: boolean;
  visible?: boolean;
  rules?: Rule[];
}