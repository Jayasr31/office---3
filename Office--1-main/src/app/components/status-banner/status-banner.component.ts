import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-banner',
  standalone: true,
  templateUrl: './status-banner.component.html',
  styleUrls: ['./status-banner.component.css']
})
export class StatusBannerComponent {
  @Input() allOperational: boolean = true;
}
