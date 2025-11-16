import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './shared/components/sidebar/sidebar';
import { HeaderComponent } from './shared/components/header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="app-container">
      <app-sidebar />
      <div class="main-content">
        <app-header />
        <router-outlet />
      </div>
    </div>
  `,
  styleUrls: ['./app.scss']
})
export class AppComponent {
  title = 'partner-portal';
}
