import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { StatusBannerComponent } from './components/status-banner/status-banner.component';
import { UptimeChartComponent } from './components/uptime-chart/uptime-chart.component';
import { SystemCardComponent } from './components/system-card/system-card.component';
import { IncidentsComponent } from './components/incidents/incidents.component';
import { StatusService } from './services/status.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    StatusBannerComponent,
    UptimeChartComponent,
    SystemCardComponent,
    IncidentsComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  systems: any[] = [];
  incidents: any[] = [];
  allOperational = true;

  constructor(private statusService: StatusService) {}

  async ngOnInit() {
    try {
      this.systems = await this.statusService.getSystems();
      this.incidents = await this.statusService.getIncidents();
      console.log('Loaded systems:', this.systems);
      console.log('Loaded incidents:', this.incidents);
    } catch (error) {
      console.error('Unable to load status data from backend:', error);
      this.systems = [];
      this.incidents = [];
    }
  }
}
