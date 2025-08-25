// src/app/dashboard/charts.module.ts
import { NgModule } from '@angular/core';
import { NgChartsModule } from 'ng2-charts';

@NgModule({
  imports: [NgChartsModule],
  exports: [NgChartsModule]
})
export class ChartsModule {}
