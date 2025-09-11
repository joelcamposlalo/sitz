import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartOptions, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NgChartsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  constructor(private router: Router) {}

  roleColors = {
    primary: '#006955',
    accent: '#7C3AED',
    secondary: '#FACC15',
    primaryLight: '#6EE7B7'
  };

  summaryData = [
    { title: 'Trámites Pendientes', value: '24', change: '+12%', changeType: 'increase' },
    { title: 'En Revisión', value: '18', change: '+5%', changeType: 'increase' },
    { title: 'Concluidos', value: '156', change: '+23%', changeType: 'increase' },
    { title: 'Requieren Atención', value: '7', change: '-15%', changeType: 'decrease' }
  ];

  processTypeData = [
    { name: 'Avaluo', value: 45, color: this.roleColors.primary },
    { name: 'Fusión de predios', value: 30, color: this.roleColors.accent },
    { name: 'Condominio', value: 35, color: this.roleColors.secondary },
    { name: 'División de predios', value: 25, color: this.roleColors.primaryLight },
    { name: 'Cancelación del padrón catastral', value: 20, color: '#B9848C' }
  ];

  monthlyData = [
    { month: 'Ene', tramites: 120, completados: 89 },
    { month: 'Feb', tramites: 145, completados: 112 },
    { month: 'Mar', tramites: 134, completados: 98 },
    { month: 'Abr', tramites: 167, completados: 134 },
    { month: 'May', tramites: 189, completados: 156 },
    { month: 'Jun', tramites: 205, completados: 178 }
  ];

  recentActivity = [
    { id: '001', type: 'Avaluo Comercial', applicant: 'Juan Pérez', status: 'pending', lastUpdate: '2h', stage: 'Validación de documentos', priority: 'normal' },
    { id: '002', type: 'Fusión de predios', applicant: 'María Rodríguez', status: 'in-review', lastUpdate: '4h', stage: 'Revisión técnica', priority: 'high' },
    { id: '003', type: 'Condominio', applicant: 'Carlos López', status: 'completed', lastUpdate: '1d', stage: 'Finalizado', priority: 'normal' },
    { id: '004', type: 'División de predios', applicant: 'Ana García', status: 'attention', lastUpdate: '3d', stage: 'Requiere documentación', priority: 'urgent' }
  ];

  performanceData = [
  { department: 'Avaluo', efficiency: 85, timeAvg: 12 },
  { department: 'Fusión de predios', efficiency: 78, timeAvg: 18 },
  { department: 'Condominio', efficiency: 92, timeAvg: 8 },
  { department: 'División de predios', efficiency: 73, timeAvg: 22 },
  { department: 'Cancelación del padrón catastral', efficiency: 80, timeAvg: 15 }
];


  pieChart: ChartData<'pie', number[], string> = { labels: [], datasets: [] };
  lineChartType: ChartType = 'line';
  lineChartLabels: string[] = [];
  lineChartData: ChartData<'line'>['datasets'] = [];
  lineChartOptions: ChartOptions = { responsive: true };

  ngOnInit() {
    this.prepareCharts();
  }

  prepareCharts() {
    this.pieChart.labels = this.processTypeData.map(p => p.name);
    this.pieChart.datasets = [
      { data: this.processTypeData.map(p => p.value), backgroundColor: this.processTypeData.map(p => p.color) }
    ];

    this.lineChartLabels = this.monthlyData.map(m => m.month);
    this.lineChartData = [
      { data: this.monthlyData.map(m => m.tramites), label: 'Iniciados', borderColor: this.roleColors.primary, fill: false },
      { data: this.monthlyData.map(m => m.completados), label: 'Completados', borderColor: this.roleColors.accent, fill: false }
    ];
  }

  getStatusBadge(status: string) {
    const statusConfig: { [key: string]: { label: string; color: string } } = {
      pending: { label: 'Pendiente', color: '#FBBF24' },
      'in-review': { label: 'En Revisión', color: '#3B82F6' },
      completed: { label: 'Concluido', color: '#10B981' },
      attention: { label: 'Requiere Atención', color: '#EF4444' }
    };
    return statusConfig[status] || { label: 'Desconocido', color: '#6B7280' };
  }

  getPriorityIndicator(priority: string) {
    const priorityConfig: { [key: string]: { color: string; label: string } } = {
      urgent: { color: '#D64E52', label: 'Urgente' },
      high: { color: '#F59E0B', label: 'Alta' },
      normal: { color: '#10B981', label: 'Normal' }
    };
    return priorityConfig[priority] || { color: '#6B7280', label: 'Normal' };
  }
}
