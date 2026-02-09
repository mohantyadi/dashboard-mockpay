import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark sticky-top" style="background: rgba(20, 27, 45, 0.8); backdrop-filter: blur(20px); border-bottom: 1px solid #1e293b; padding: 1rem 0;">
      <div class="container-fluid px-4">
        <a class="navbar-brand d-flex align-items-center gap-2" routerLink="/dashboard" style="font-size: 1.5rem; font-weight: 700;">
          <i class="fas fa-credit-card"></i>
          <span style="background: linear-gradient(135deg, #6366f1, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">MockPay</span>
        </a>
        
        <button class="navbar-toggler" type="button" (click)="toggleMenu()">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" [class.show]="isMenuOpen">
          <ul class="navbar-nav mx-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                <i class="fas fa-chart-line me-2"></i>Dashboard
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/transactions" routerLinkActive="active">
                <i class="fas fa-exchange-alt me-2"></i>Transactions
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/customers" routerLinkActive="active">
  <i class="fas fa-users me-2"></i>Customers
</a>

            </li>
            <li class="nav-item">
              <a class="nav-link" href="/analytics  " routerLinkActive="active">
                <i class="fas fa-chart-pie me-2"></i>Analytics
              </a>
            </li>
          </ul>
          
          <div class="d-flex align-items-center gap-3">
            <button class="btn btn-gradient">
              <i class="fas fa-plus me-2"></i>New Payment
            </button>
            <div class="profile-avatar">A</div>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .nav-link {
      color: #94a3b8 !important;
      font-weight: 500;
      padding: 0.5rem 1rem !important;
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .nav-link:hover,
    .nav-link.active {
      color: #f1f5f9 !important;
      background: rgba(99, 102, 241, 0.1) !important;
    }

    .profile-avatar {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: linear-gradient(135deg, #ec4899, #8b5cf6);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .profile-avatar:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 15px rgba(236, 72, 153, 0.4);
    }
  `]
})
export class NavbarComponent {
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}