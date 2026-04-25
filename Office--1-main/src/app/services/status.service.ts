import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StatusService {
  private backendUrl: string;

  constructor() {
    // Use a relative API path so Angular can proxy requests during development.
    this.backendUrl = '';
    console.log('Using relative backend URL path for API proxying');
  }

  async getSystems() {
    console.log('Fetching systems from:', this.backendUrl + '/api/status');
    try {
      const response = await fetch(`${this.backendUrl}/api/status`);
      console.log('Response status:', response.status, response.statusText);
      if (!response.ok) {
        console.error('Response not ok:', response.status);
        throw new Error(`Failed to load system status from backend: ${response.status}`);
      }
      const data = await response.json();
      console.log('Systems response:', data);
      return data;
    } catch (error) {
      console.error('Error fetching systems:', error);
      throw error;
    }
  }

  async getIncidents() {
    console.log('Fetching incidents from:', this.backendUrl + '/api/incidents');
    try {
      const response = await fetch(`${this.backendUrl}/api/incidents`);
      console.log('Response status:', response.status, response.statusText);
      if (!response.ok) {
        console.error('Response not ok:', response.status);
        throw new Error(`Failed to load incidents from backend: ${response.status}`);
      }
      const data = await response.json();
      console.log('Incidents response:', data);
      return data;
    } catch (error) {
      console.error('Error fetching incidents:', error);
      throw error;
    }
  }
}
