import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StatusService {
  getSystems() {
    return [
      {
        name: 'Admin Panel',
        status: 'Operational',
        uptime: 100.0,
        startDate: '90 days ago',
        currentDate: 'Today'
      },
      {
        name: 'One-time payment',
        status: 'Operational',
        uptime: 100.0,
        startDate: '90 days ago',
        currentDate: 'Today'
      },
      {
        name: 'Customer registration',
        status: 'Operational',
        uptime: 100.0,
        startDate: '90 days ago',
        currentDate: 'Today'
      },
      {
        name: 'Customer portal',
        status: 'Operational',
        uptime: 100.0,
        startDate: '90 days ago',
        currentDate: 'Today'
      }
    ];
  }

  getIncidents() {
    return [
      {
        date: 'Apr 22, 2026',
        incidents: [
          { text: 'No incidents reported today.' }
        ]
      },
      {
        date: 'Apr 21, 2026',
        incidents: [
          { text: 'No incidents reported.' }
        ]
      },
      {
        date: 'Apr 20, 2026',
        incidents: [
          { text: 'No incidents reported.' }
        ]
      },
      {
        date: 'Apr 19, 2026',
        incidents: [
          { text: 'No incidents reported.' }
        ]
      },
      {
        date: 'Apr 18, 2026',
        incidents: [
          { text: 'No incidents reported.' }
        ]
      },
      {
        date: 'Apr 17, 2026',
        incidents: [
          {
            title: 'Problems with inbound customer service calls with Swedish support line',
            status: 'Resolved',
            statusMessage: 'This incident has been resolved.',
            time: 'Apr 17, 14:07 EEST',
            description: 'Our customer service provider is facing problems with inbound customer service calls with Swedish support line.'
          }
        ]
      }
    ];
  }
}
