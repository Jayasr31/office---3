# Status Dashboard - Angular

A beautiful status dashboard application built with Angular that displays system uptime, incidents, and operational status.

## Features

- **Header**: VIRTA logo and Subscribe to Updates button
- **Status Banner**: Shows overall system operational status
- **System Cards**: Display individual system status with uptime percentages and timeline
- **Incidents Section**: Historical list of incidents grouped by date
- **Responsive Design**: Works on desktop and tablet devices

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/
│   │   ├── status-banner/
│   │   ├── uptime-chart/
│   │   ├── system-card/
│   │   └── incidents/
│   ├── services/
│   │   └── status.service.ts
│   ├── app.component.ts
│   ├── app.component.html
│   └── app.component.css
├── index.html
├── main.ts
└── styles.css
```

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:4200`

3. **Build for production**:
   ```bash
   npm run build
   ```
   The build artifacts will be stored in the `dist/` directory.

## Components

### HeaderComponent
Displays the VIRTA logo and Subscribe to Updates button.

### StatusBannerComponent
Shows the overall system status (All Systems Operational / System Degraded).

### SystemCardComponent
Displays individual system status with:
- System name
- Operational status
- Uptime percentage visualization
- Timeline information

### IncidentsComponent
Lists past incidents grouped by date with:
- Incident descriptions
- Status updates
- Timeline information

### StatusService
Provides:
- `getSystems()`: Returns array of system status data
- `getIncidents()`: Returns array of incident data

## Technologies

- Angular 17
- TypeScript
- CSS3
- RxJS

## Customization

### Adding/Modifying Systems
Update the `getSystems()` method in `src/app/services/status.service.ts`

### Adding/Modifying Incidents
Update the `getIncidents()` method in `src/app/services/status.service.ts`

### Styling
- Global styles: `src/styles.css`
- Component styles: Located in respective component CSS files