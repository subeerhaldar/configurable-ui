import { ControlConfig, Rule } from './control.model';

export interface SectionConfig {
  id: string;
  title?: string;
  layout: 'grid' | 'flex' | 'column';
  columns?: number;
  cssClass?: string;
  controls: ControlConfig[];
  rules?: Rule[];
}