import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartData } from '../../models/transaction.model';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="chart-container d-flex align-items-end justify-content-around">
      <div class="chart-bar" *ngFor="let data of chartData">
        <div class="bar" [style.height.px]="getBarHeight(data.amount)">
          <div class="bar-tooltip">\₹{{ data.amount | number }}</div>
        </div>
        <small class="text-secondary mt-2">{{ data.day }}</small>
      </div>
    </div>
  `,
  styles: [`
    .chart-container {
      height: 300px;
      padding: 20px 0;
    }

    .chart-bar {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      position: relative;
      flex: 1;
    }

    .bar {
      width: 100%;
      max-width: 50px;
      background: linear-gradient(180deg, #6366f1, #8b5cf6);
      border-radius: 8px 8px 0 0;
      transition: all 0.3s ease;
      position: relative;
      cursor: pointer;
    }

    .bar:hover {
      background: linear-gradient(180deg, #4f46e5, #ec4899);
      box-shadow: 0 0 30px rgba(99, 102, 241, 0.5);
    }

    .bar-tooltip {
      position: absolute;
      top: -40px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .bar:hover .bar-tooltip {
      opacity: 1;
    }
  `]
})
export class ChartComponent implements OnChanges {
  @Input() chartData: ChartData[] = [];
  maxAmount: number = 0;

  ngOnChanges() {
    if (this.chartData.length > 0) {
      this.maxAmount = Math.max(...this.chartData.map(d => d.amount));
    }
  }

  getBarHeight(amount: number): number {
    return this.maxAmount > 0 ? (amount / this.maxAmount) * 280 : 0;
  }
}