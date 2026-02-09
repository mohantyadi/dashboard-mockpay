import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-card stat-card p-4">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <div>
          <p class="text-secondary mb-1">{{ title }}</p>

          <h2 class="stat-value mb-0">
            {{ prefix }}{{ value ?? 0 }}
          </h2>
        </div>

        <div class="stat-icon">
          <i class="fas {{ icon }}"></i>
        </div>
      </div>

      <div class="d-flex align-items-center">
        <span class="badge-trend" [class.up]="change >= 0" [class.down]="change < 0">
          <i class="fas" [class.fa-arrow-up]="change >= 0" [class.fa-arrow-down]="change < 0"></i>
          {{ change >= 0 ? '+' : '' }}{{ change | number:'1.1-1' }}%
        </span>
        <span class="text-secondary ms-2 small">vs last period</span>
      </div>
    </div>
  `
})
export class StatCardComponent {
  @Input() title: string = '';
  @Input() value: string | number | null = 0;
  @Input() change: number = 0;
  @Input() icon: string = '';
  @Input() prefix: string = '';
}
