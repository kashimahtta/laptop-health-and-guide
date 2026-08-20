# FastAPI integration notes

Planned endpoints:

- `GET /api/system/metrics`
- `GET /api/system/battery`
- `GET /api/system/storage`
- `GET /api/system/temperature`
- `GET /api/health-score`
- `GET /api/ai/insights`
- `POST /api/ai/chat`

The frontend is currently demo-only. Monitoring adapters can be implemented with `psutil`, then exposed through these routes without changing the page contracts.
