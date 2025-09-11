import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MenuItem {
  id: string;
  label: string;
  icon: string; 
  submenu?: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  @Input() collapsed: boolean = false;

  roleColors = { primary: '#9333ea' };
  roleName = 'Catastro Municipal';

  activeView: string = 'dashboard';
  expandedMenus: string[] = [];

  menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-regular fa-house' },
    { id: 'tramites', label: 'Ingresa Trámite', icon: 'fa-regular fa-file-lines' },
    { id: 'tramites', label: 'Seguimiento de Trámite', icon: 'fa-regular fa-eye' },
    {
      id: 'consulta',
      label: 'Consulta',
      icon: 'fa-solid fa-search',
      submenu: [
        { id: 'consulta-express', label: 'Consulta Express', icon: 'fa-solid fa-magnifying-glass' },
        { id: 'consulta-documentos', label: 'Consulta Documentos', icon: 'fa-regular fa-folder' }
      ]
    },
    { id: 'calendar', label: 'Calendario', icon: 'fa-regular fa-calendar' },
    { id: 'administracion', label: 'Administración', icon: 'fa-regular fa-sun' }
  ];

  toggleMenu(item: MenuItem) {
    if (item.submenu) {
      if (this.expandedMenus.includes(item.id)) {
        this.expandedMenus = this.expandedMenus.filter(id => id !== item.id);
      } else {
        this.expandedMenus.push(item.id);
      }
    } else {
      this.setActiveView(item.id);
    }
  }

  setActiveView(viewId: string) {
    this.activeView = viewId;
  }
}



