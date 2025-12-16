import { Rule } from './control.model';
import { SectionConfig } from './section.model';

export interface PageConfig {
  id: string;
  route: string;
  title: string;
  description?: string;
  cssClass?: string;
  sections: SectionConfig[];
  rules?: Rule[];
}