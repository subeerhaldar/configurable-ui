import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PageConfig } from '../models';
import { JsonConfigService } from '../services/json-config.service';
import { TenantConfigService } from '../services/tenant-config.service';
import { RuleEvaluationService } from '../services/rule-evaluation.service';
import { SectionRendererComponent } from './section-renderer.component';

@Component({
  selector: 'app-page-renderer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SectionRendererComponent],
  template: `
    <div [ngClass]="pageConfig()?.cssClass" class="container mx-auto p-4">
      <h1 class="text-3xl font-bold mb-4">{{ pageConfig()?.title }}</h1>
      <p class="mb-4" *ngIf="pageConfig()?.description">{{ pageConfig()?.description }}</p>
      <form [formGroup]="formGroup" class="space-y-4" *ngIf="pageConfig()">
        <app-section-renderer
          *ngFor="let section of pageConfig()?.sections"
          [section]="section"
          [formGroup]="formGroup"
          [controlStates]="controlStates()">
        </app-section-renderer>
      </form>
    </div>
  `
})
export class PageRendererComponent implements OnInit {
  pageId!: string;

  pageConfig = signal<PageConfig | null>(null);
  formGroup = new FormGroup({});
  controlStates = signal(new Map<string, { visible: boolean; enabled: boolean }>());

  private jsonConfig = inject(JsonConfigService);
  private tenantService = inject(TenantConfigService);
  private ruleService = inject(RuleEvaluationService);
  private route = inject(ActivatedRoute);

  async ngOnInit() {
    this.pageId = this.route.snapshot.params['pageId'];
    const tenantId = this.tenantService.getTenantId();
    const config = await this.jsonConfig.getMergedPageConfig(this.pageId, tenantId || undefined);
    this.pageConfig.set(config);
    if (config) {
      this.buildForm(config);
      this.evaluateRules();
      this.formGroup.valueChanges.subscribe(() => this.evaluateRules());
    }
  }

  private buildForm(config: PageConfig) {
    for (const section of config.sections) {
      for (const control of section.controls) {
        this.formGroup.addControl(control.id, new FormControl(control.defaultValue || null));
        this.controlStates().set(control.id, {
          visible: control.visible !== false,
          enabled: control.enabled !== false
        });
      }
    }
  }

  private evaluateRules() {
    const config = this.pageConfig();
    if (!config) return;

    const data = this.formGroup.value;
    const states = new Map(this.controlStates());

    // Evaluate page rules
    if (config.rules) {
      for (const rule of config.rules) {
        if (this.ruleService.evaluateCondition(rule.condition, data)) {
          this.ruleService.applyActions(rule.actions, this.formGroup, states);
        }
      }
    }

    // Evaluate section rules
    for (const section of config.sections) {
      if (section.rules) {
        for (const rule of section.rules) {
          if (this.ruleService.evaluateCondition(rule.condition, data)) {
            this.ruleService.applyActions(rule.actions, this.formGroup, states);
          }
        }
      }

      // Evaluate control rules
      for (const control of section.controls) {
        if (control.rules) {
          for (const rule of control.rules) {
            if (this.ruleService.evaluateCondition(rule.condition, data)) {
              this.ruleService.applyActions(rule.actions, this.formGroup, states);
            }
          }
        }
      }
    }

    this.controlStates.set(states);
  }
}