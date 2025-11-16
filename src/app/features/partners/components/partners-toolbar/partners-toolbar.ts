import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../../../shared/components/button/button';

@Component({
  selector: 'app-partners-toolbar',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './partners-toolbar.html',
  styleUrls: ['./partners-toolbar.scss']
})
export class PartnersToolbarComponent {
  @Output() messagePartners = new EventEmitter<void>();
  @Output() exportList = new EventEmitter<void>();
  @Output() chooseColumns = new EventEmitter<void>();

  dateRange = signal('July 6, 2022 - Aug 5, 2022');
  isDatePickerOpen = signal(false);

  toggleDatePicker(): void {
    this.isDatePickerOpen.update(value => !value);
  }

  onMessagePartners(): void {
    this.messagePartners.emit();
  }

  onExportList(): void {
    this.exportList.emit();
  }

  onChooseColumns(): void {
    this.chooseColumns.emit();
  }
}
