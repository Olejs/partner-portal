import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartnersService } from '../../core/services/partners.service';
import { Partner } from '../../core/models/partner.model';
import { PartnersToolbarComponent } from './components/partners-toolbar/partners-toolbar';
import { PartnersTableComponent } from './components/partners-table/partners-table';
import { PaginationComponent } from './components/pagination/pagination';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [
    CommonModule,
    PartnersToolbarComponent,
    PartnersTableComponent,
    PaginationComponent
  ],
  templateUrl: './partners.html',
  styleUrls: ['./partners.scss']
})
export class PartnersComponent implements OnInit {
  partners = signal<Partner[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);

  currentPage = signal(1);
  itemsPerPage = signal(14);

  paginatedPartners = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage();
    const end = start + this.itemsPerPage();
    return this.partners().slice(start, end);
  });

  constructor(private partnersService: PartnersService) {}

  ngOnInit(): void {
    this.loadPartners();
  }

  loadPartners(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.partnersService.getPartners().subscribe({
      next: (data) => {
        this.partners.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err.message || 'Failed to load partners data');
        this.isLoading.set(false);
        console.error('Error loading partners:', err);
      }
    });
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onMessagePartners(): void {
    alert('Message Partners functionality - Coming soon!');
  }

  onExportList(): void {
    alert('Export List functionality - Coming soon!');
  }

  onChooseColumns(): void {
    alert('Choose Columns functionality - Coming soon!');
  }

  onDeletePartner(partnerId: string): void {
    const confirmed = confirm(`Are you sure you want to view details for partner ${partnerId}?`);
    if (confirmed) {
      alert(`Opening details for partner ID: ${partnerId}`);
    }
  }

  retryLoading(): void {
    this.loadPartners();
  }
}
