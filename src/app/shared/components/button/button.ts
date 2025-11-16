import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ListIcon} from '../../../icons/list-icon/list-icon';
import {ColumnsIcon} from '../../../icons/columns-icon/columns-icon';
import {MessageIcon} from '../../../icons/message-icon/message-icon';
import {DownloadIcon} from '../../../icons/download-icon/download-icon';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, ListIcon, ColumnsIcon, MessageIcon, DownloadIcon],
  templateUrl: './button.html',
  styleUrls: ['./button.scss']
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'medium';
  @Input() disabled = false;
  @Input() fullWidth = false;
  @Input() icon?: string;
  @Input() afterIcon?: string;
  @Output() clicked = new EventEmitter<void>();

  onClick(): void {
    if (!this.disabled) {
      this.clicked.emit();
    }
  }
}
