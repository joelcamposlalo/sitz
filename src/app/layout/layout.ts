import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [SidebarComponent, HeaderComponent, RouterOutlet, CommonModule],
  templateUrl: './layout.html'
})
export class LayoutDashboard {
  collapsedSidebar = false;

  toggleSidebar() {
    this.collapsedSidebar = !this.collapsedSidebar;
  }
}

