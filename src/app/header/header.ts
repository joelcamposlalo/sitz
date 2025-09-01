import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html'
})
export class HeaderComponent {
  userMenuOpen = false;

  onToggleSidebar() {
    // Dispara evento al layout para ocultar sidebar
    const event = new CustomEvent('toggleSidebar');
    window.dispatchEvent(event);
  }

  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
  }
}

