# Security Best Practices Architecture Specification

SmartRoad AI implements multi-layered enterprise defense strategies to safeguard user telemetry, critical traffic infrastructure, and AI decision systems.

## 1. Role-Based Access Control (RBAC) & Authentication
- **JWT Authorization**: Cryptographically signed access tokens using `HS256` or `RS256` with strict expiration periods (7 days).
- **Role Enforcement**:
  - `citizen`: Anonymous or logged-in users; restricted to viewing public heatmaps, reporting potholes, and requesting optimized routes.
  - `emergency_driver`: Authenticated ambulance/fire unit drivers; authorized to activate Green Wave Signal Override corridors.
  - `traffic_controller`: Traffic department personnel with control rights over signal timing overrides.
  - `municipal_admin`: Municipal authority users with permission to update infrastructure repair status and access spatial analytics audit logs.

## 2. Telemetry Privacy & Geo-Obfuscation
- **Location Obfuscation**: User smartphone GPS telemetry streams are rounded to 4 decimal places (~11 meters) to protect citizen exact home/work privacy during routine routing.
- **Differential Privacy**: Accelerometer anomaly logs are decoupled from user identification before storing in the central PostGIS database.

## 3. Threat Mitigation & API Security
- **Rate Limiting**: FastAPI endpoints are protected by slowapi sliding window rate limiters (e.g., 60 requests/minute per IP) to prevent denial-of-service on spatial solver APIs.
- **Input Sanitization & SQL Injection Defense**: All database queries strictly leverage SQLAlchemy ORM parameter binding and Pydantic V2 strict type validation.
- **CORS Protection**: Access to REST and WebSocket endpoints is locked down to explicit domain white-lists (`CORS_ORIGINS`).
- **WebSocket Security**: Emergency corridor WebSockets require token query validation (`/ws/corridor/{vehicle_id}?token=...`) prior to channel acceptance.

## 4. Signal Control Safety Fail-Safes
- **Hardware Interlocks**: Traffic signal override holds are capped at a hard maximum of 90 seconds per junction to prevent city-wide traffic deadlocks.
- **Automatic Fallback**: If an emergency vehicle disconnects from the telemetry WebSocket for more than 15 seconds, signal preemption automatically releases back to fixed timing loops.
