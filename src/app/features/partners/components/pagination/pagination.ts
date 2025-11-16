import { Component, Input, Output, EventEmitter, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.html',
  styleUrls: ['./pagination.scss']
})
export class PaginationComponent {
  @Input() set totalItems(value: number) {
    this._totalItems.set(value);
  }
  @Input() set itemsPerPage(value: number) {
    this._itemsPerPage.set(value);
  }
  @Input() set currentPage(value: number) {
    this._currentPage.set(value);
  }

  @Output() pageChange = new EventEmitter<number>();

  public _totalItems = signal(0);
  public _itemsPerPage = signal(15);
  public _currentPage = signal(1);

  totalPages = computed(() =>
    Math.ceil(this._totalItems() / this._itemsPerPage())
  );

  startItem = computed(() =>
    (this._currentPage() - 1) * this._itemsPerPage() + 1
  );

  endItem = computed(() =>
    Math.min(this._currentPage() * this._itemsPerPage(), this._totalItems())
  );

  canGoPrevious = computed(() => this._currentPage() > 1);
  canGoNext = computed(() => this._currentPage() < this.totalPages());

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this._currentPage.set(page);
      this.pageChange.emit(page);
    }
  }

  previousPage(): void {
    if (this.canGoPrevious()) {
      this.goToPage(this._currentPage() - 1);
    }
  }

  nextPage(): void {
    if (this.canGoNext()) {
      this.goToPage(this._currentPage() + 1);
    }
  }
}
