import { PageConfig } from './page.model';

export interface TenantConfig {
  tenantId: string;
  pages: { [pageId: string]: Partial<PageConfig> };
}