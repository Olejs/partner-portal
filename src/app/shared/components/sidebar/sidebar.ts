import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {DashboardIconComponent} from '../../../icons/dashboard-icon/dashboard-icon';
import {LogoIconComponent} from '../../../icons/logo-icon/logo-icon';
import {PartnersIcon} from '../../../icons/partners-icon/partners-icon';
import {ApprovalsIcon} from '../../../icons/approvals-icon/approvals-icon';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  active: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, DashboardIconComponent, LogoIconComponent, PartnersIcon, ApprovalsIcon],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    {
      icon: 'dashboard',
      label: 'Dashboard',
      route: '/dashboard',
      active: true
    },
    {
      icon: 'partners',
      label: 'Partners',
      route: '/partners',
      active: false
    },
    {
      icon: 'approvals',
      label: 'Approvals',
      route: '/approvals',
      active: false
    }
  ];
}
