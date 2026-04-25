# C# Backend API

This backend serves hardcoded status and incident data.

## Run

1. Install the .NET SDK (required .NET 8 or later).
2. From the `backend/StatusApi` folder run:

```bash
cd backend/StatusApi
dotnet run
```

3. The API listens on the default Kestrel port, e.g. `http://localhost:5000`.

## Endpoints

- `GET /api/status`
- `GET /api/incidents`
