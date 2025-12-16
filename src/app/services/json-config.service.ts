import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { PageConfig, TenantConfig } from '../models';

@Injectable({
  providedIn: 'root'
})
export class JsonConfigService {
  private pagesCache = new Map<string, PageConfig>();
  private tenantCache = new Map<string, TenantConfig>();
  private pagesListCache: string[] | null = null;

  constructor(private http: HttpClient) {}

  async loadPagesList(): Promise<string[]> {
    if (this.pagesListCache) return this.pagesListCache;
    try {
      this.pagesListCache = await firstValueFrom(this.http.get<string[]>('/assets/pages.json')) || [];
      return this.pagesListCache;
    } catch {
      return [];
    }
  }

  async loadPageConfig(pageId: string): Promise<PageConfig | null> {
    if (this.pagesCache.has(pageId)) return this.pagesCache.get(pageId)!;
    // Check localStorage first
    const stored = localStorage.getItem(`page-${pageId}`);
    if (stored) {
      try {
        const config = JSON.parse(stored);
        this.pagesCache.set(pageId, config);
        return config;
      } catch {
        localStorage.removeItem(`page-${pageId}`);
      }
    }
    // Load from http
    try {
      const config = await firstValueFrom(this.http.get<PageConfig>(`/assets/pages/${pageId}.json`));
      this.pagesCache.set(pageId, config);
      return config;
    } catch {
      return null;
    }
  }

  async loadTenantConfig(tenantId: string): Promise<TenantConfig | null> {
    if (this.tenantCache.has(tenantId)) return this.tenantCache.get(tenantId)!;
    try {
      const config = await firstValueFrom(this.http.get<TenantConfig>(`assets/configs/tenants/${tenantId}.json`));
      this.tenantCache.set(tenantId, config);
      return config;
    } catch {
      return null;
    }
  }

  async getMergedPageConfig(pageId: string, tenantId?: string): Promise<PageConfig | null> {
    const base = await this.loadPageConfig(pageId);
    if (!base) return null;
    if (!tenantId) return base;
    const tenant = await this.loadTenantConfig(tenantId);
    if (!tenant || !tenant.pages[pageId]) return base;
    return this.deepMerge(base, tenant.pages[pageId]);
  }

  updatePageConfig(pageId: string, config: PageConfig): void {
    localStorage.setItem(`page-${pageId}`, JSON.stringify(config));
    this.pagesCache.set(pageId, config);
  }

  private deepMerge(target: any, source: any): any {
    if (source == null || typeof source !== 'object') return source;
    if (target == null || typeof target !== 'object') return source;
    const result = Array.isArray(target) ? [...target] : { ...target };
    for (const key in source) {
      if (source[key] != null && typeof source[key] === 'object') {
        result[key] = this.deepMerge(target[key], source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  }
}