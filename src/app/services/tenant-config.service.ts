import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TenantConfigService {
  private tenantIdSignal = signal<string | null>(null);

  constructor() {
    this.resolveTenant();
  }

  private resolveTenant(): void {
    const hostname = window.location.hostname;
    const parts = hostname.split('.');
    if (parts.length > 1 && parts[0] !== 'localhost' && parts[0] !== 'www') {
      this.tenantIdSignal.set(parts[0]);
    } else {
      // Could check headers or config, but for now null
      this.tenantIdSignal.set(null);
    }
  }

  getTenantId(): string | null {
    return this.tenantIdSignal();
  }
}