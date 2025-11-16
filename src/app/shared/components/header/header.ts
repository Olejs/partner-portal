import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  selectedPowerPlate = signal('Power Plate');
  isDropdownOpen = signal(false);

  powerPlates = [
    'Power Plate',
    'Dashboard Alpha',
    'Dashboard Beta'
  ];

  toggleDropdown(): void {
    this.isDropdownOpen.update(value => !value);
  }

  selectPowerPlate(plate: string): void {
    this.selectedPowerPlate.set(plate);
    this.isDropdownOpen.set(false);
  }
}
