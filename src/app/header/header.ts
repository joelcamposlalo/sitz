import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html'
})
export class HeaderComponent {
  userMenuOpen = false;

  @Output() onToggleSidebar = new EventEmitter<void>();

  toggleSidebarClick() {
    this.onToggleSidebar.emit(); 
  }

  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
  }
}