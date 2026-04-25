import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface UptimeSegment {
  index: number;
  status: 'operational' | 'degraded' | 'down';
  percentage: number;
  date: string;
}

@Component({
  selector: 'app-system-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './system-card.component.html',
  styleUrls: ['./system-card.component.css']
})
export class SystemCardComponent implements OnInit {
  @Input() system: any;
  
  segments: UptimeSegment[] = [];
  hoveredSegment: UptimeSegment | null = null;
  showTooltip = false;
  tooltipPosition = { x: 0, y: 0 };

  ngOnInit() {
    if (this.system) {
      this.generateSegments();
    } else {
      console.warn('System data not available for system-card component');
    }
  }

  generateSegments() {
    if (!this.system) {
      console.warn('Cannot generate segments: system is undefined');
      return;
    }
    
    const totalDays = 90;
    const segmentCount = 90;
    
    for (let i = 0; i < segmentCount; i++) {
      const daysAgo = totalDays - i;
      this.segments.push({
        index: i,
        status: 'operational',
        percentage: this.system.uptime || 100,
        date: `${daysAgo} days ago`
      });
    }
    console.log(`Generated ${this.segments.length} segments for ${this.system.name}`);
  }

  onBarHover(event: MouseEvent) {
    const bar = event.currentTarget as HTMLElement;
    const rect = bar.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const segmentIndex = Math.floor((percentage / 100) * this.segments.length);
    
    if (segmentIndex >= 0 && segmentIndex < this.segments.length) {
      this.hoveredSegment = this.segments[segmentIndex];
      this.showTooltip = true;
      this.tooltipPosition.x = event.clientX;
      this.tooltipPosition.y = rect.top;
    }
  }

  onSegmentLeave() {
    this.hoveredSegment = null;
    this.showTooltip = false;
  }

  getStatusColor(): string {
    return this.system.status === 'Operational' ? '#4caf50' : '#ff9800';
  }
}
