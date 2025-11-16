import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Partner } from '../../../../core/models/partner.model';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format-pipe';
import { ButtonComponent } from '../../../../shared/components/button/button';

type SortColumn = 'id' | 'partnerName' | 'partnerType' | 'conversions' | 'commissions' | 'grosssales' | 'contract';
type SortDirection = 'asc' | 'desc' | null;

@Component({
  selector: 'app-partners-table',
  standalone: true,
  imports: [CommonModule, CurrencyFormatPipe, ButtonComponent],
  templateUrl: './partners-table.html',
  styleUrls: ['./partners-table.scss']
})
export class PartnersTableComponent {
  @Input() set partners(value: Partner[]) {
    this._partners.set(value);
  }
  @Output() deletePartner = new EventEmitter<string>();

  private _partners = signal<Partner[]>([]);

  sortColumn = signal<SortColumn | null>(null);
  sortDirection = signal<SortDirection>(null);

  sortedPartners = computed(() => {
    const partners = [...this._partners()];
    const column = this.sortColumn();
    const direction = this.sortDirection();

    if (!column || !direction) {
      return partners;
    }

    return partners.sort((a, b) => {
      let aVal = a[column];
      let bVal = b[column];

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return direction === 'asc' ? aVal - bVal : bVal - aVal;
      }

      const aStr = String(aVal).toLowerCase();
      const bStr = String(bVal).toLowerCase();

      if (direction === 'asc') {
        return aStr.localeCompare(bStr);
      } else {
        return bStr.localeCompare(aStr);
      }
    });
  });

  onSort(column: SortColumn): void {
    if (this.sortColumn() === column) {
      if (this.sortDirection() === 'asc') {
        this.sortDirection.set('desc');
      } else if (this.sortDirection() === 'desc') {
        this.sortDirection.set(null);
        this.sortColumn.set(null);
      } else {
        this.sortDirection.set('asc');
      }
    } else {
      this.sortColumn.set(column);
      this.sortDirection.set('asc');
    }
  }

  onDelete(partnerId: string): void {
    this.deletePartner.emit(partnerId);
  }

  getSortIcon(column: SortColumn): string {
    if (this.sortColumn() !== column) {
      return 'none';
    }
    return this.sortDirection() === 'asc' ? 'asc' : 'desc';
  }
}
