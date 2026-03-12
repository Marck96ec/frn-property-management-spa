# 📡 API CONTRACT - PropTech Backend

Contrato de API REST esperado por el frontend Angular.

---

## Base URL

```
Development: http://localhost:8080/api
Production: https://api.yourproptech.com/api
```

---

## Response Format

Todas las respuestas siguen este formato estándar:

```typescript
{
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
  timestamp: Date;
}
```

### Ejemplo Success Response

```json
{
  "success": true,
  "data": {
    "id": "123",
    "name": "John Doe"
  },
  "timestamp": "2026-03-10T10:30:00Z"
}
```

### Ejemplo Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["Email is required", "Email format is invalid"],
    "password": ["Password must be at least 8 characters"]
  },
  "timestamp": "2026-03-10T10:30:00Z"
}
```

---

## Authentication Endpoints

### POST /auth/login

Autenticar usuario.

**Request**:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "rememberMe": false
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "refresh_token_here",
    "expiresIn": 3600,
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "TENANT",
      "profileImageUrl": "https://..."
    }
  },
  "timestamp": "2026-03-10T10:30:00Z"
}
```

### POST /auth/logout

Cerrar sesión.

**Headers**: `Authorization: Bearer <token>`

**Response**:
```json
{
  "success": true,
  "message": "Logged out successfully",
  "timestamp": "2026-03-10T10:30:00Z"
}
```

### POST /auth/refresh

Renovar token.

**Request**:
```json
{
  "refreshToken": "refresh_token_here"
}
```

**Response**: Same as /auth/login

### POST /auth/forgot-password

Solicitar recuperación de contraseña.

**Request**:
```json
{
  "email": "user@example.com"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Password reset email sent",
  "timestamp": "2026-03-10T10:30:00Z"
}
```

---

## Tenant Endpoints

### GET /tenants/:id/dashboard

Obtener resumen del dashboard del arrendatario.

**Headers**: `Authorization: Bearer <token>`

**Response**:
```json
{
  "success": true,
  "data": {
    "tenant": {
      "id": "uuid",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "profileImageUrl": "https://..."
    },
    "apartment": {
      "id": "uuid",
      "unitNumber": "301",
      "buildingName": "Edificio Central",
      "buildingAddress": "Av. Principal 123"
    },
    "contract": {
      "id": "uuid",
      "startDate": "2025-01-01T00:00:00Z",
      "endDate": "2026-01-01T00:00:00Z",
      "monthlyRent": 500000,
      "status": "ACTIVE"
    },
    "score": {
      "id": "uuid",
      "tenantId": "uuid",
      "score": 85,
      "level": "GOOD",
      "paymentScore": 90,
      "maintenanceScore": 80,
      "complianceScore": 85,
      "factors": {
        "onTimePayments": 10,
        "totalPayments": 12,
        "maintenanceRequests": 2,
        "unresolvedIssues": 0,
        "contractViolations": 0
      },
      "recommendations": [
        "Mantén tus pagos al día para mejorar tu score",
        "Reporta incidencias a tiempo"
      ],
      "calculatedAt": "2026-03-10T10:30:00Z",
      "createdAt": "2026-03-10T10:30:00Z",
      "updatedAt": "2026-03-10T10:30:00Z"
    },
    "nextPayment": {
      "id": "uuid",
      "contractId": "uuid",
      "tenantId": "uuid",
      "amount": 500000,
      "dueDate": "2026-04-01T00:00:00Z",
      "status": "PENDING",
      "createdAt": "2026-03-01T00:00:00Z",
      "updatedAt": "2026-03-01T00:00:00Z"
    },
    "pendingAmount": 500000,
    "recentEvents": [
      {
        "id": "uuid",
        "tenantId": "uuid",
        "eventType": "PAYMENT_RECEIVED",
        "title": "Pago recibido",
        "description": "Pago de arriendo marzo 2026",
        "eventDate": "2026-03-05T10:00:00Z",
        "createdAt": "2026-03-05T10:00:00Z"
      }
    ],
    "upcomingEvents": [
      {
        "id": "uuid",
        "tenantId": "uuid",
        "eventType": "PAYMENT_RECEIVED",
        "title": "Próximo pago",
        "description": "Pago de arriendo abril 2026",
        "eventDate": "2026-04-01T00:00:00Z",
        "createdAt": "2026-03-01T00:00:00Z"
      }
    ],
    "parkingInfo": {
      "spotNumber": "P-45",
      "floor": -2,
      "section": "A"
    },
    "alerts": [
      {
        "type": "WARNING",
        "message": "Tu próximo pago vence en 5 días"
      }
    ]
  },
  "timestamp": "2026-03-10T10:30:00Z"
}
```

### GET /tenants/:id

Obtener perfil del arrendatario.

**Response**: Entidad Tenant completa

### PUT /tenants/:id

Actualizar perfil del arrendatario.

**Request**:
```json
{
  "phone": "+56912345678",
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "+56987654321",
    "relationship": "Spouse"
  }
}
```

**Response**: Entidad Tenant actualizada

---

## Contract Endpoints

### GET /contracts/tenant/:tenantId/current

Obtener contrato vigente del arrendatario.

**Response**: Entidad LeaseContract

### GET /contracts/tenant/:tenantId/history

Obtener historial de contratos.

**Response**: Array de LeaseContract

### GET /contracts/:id

Obtener contrato por ID.

**Response**: Entidad LeaseContract

### GET /contracts/:id/download

Descargar PDF del contrato.

**Response**: Blob (application/pdf)

---

## Billing Endpoints

### GET /billing/tenant/:tenantId/pending

Obtener pagos pendientes.

**Response**: Array de Payment

### GET /billing/tenant/:tenantId/history?startDate=&endDate=

Obtener historial de pagos.

**Query Params**:
- startDate (optional): ISO date
- endDate (optional): ISO date

**Response**: Array de Payment

### GET /billing/payments/:id

Obtener pago por ID.

**Response**: Entidad Payment

### GET /billing/payments/:id/receipt

Descargar comprobante de pago.

**Response**: Blob (application/pdf)

### GET /billing/tenant/:tenantId/pending-amount

Obtener monto total pendiente.

**Response**:
```json
{
  "success": true,
  "data": 1500000,
  "timestamp": "2026-03-10T10:30:00Z"
}
```

---

## Utility Endpoints

### GET /utilities/tenant/:tenantId/current

Obtener servicios básicos actuales.

**Response**: Array de UtilityBill

### GET /utilities/tenant/:tenantId/history

Obtener historial de servicios.

**Response**: Array de UtilityBill

### GET /utilities/:id

Obtener servicio por ID.

**Response**: Entidad UtilityBill

### GET /utilities/:id/invoice

Descargar factura del servicio.

**Response**: Blob (application/pdf)

---

## Parking Endpoints

### GET /parking/tenant/:tenantId/summary

Obtener resumen de parqueadero.

**Response**:
```json
{
  "success": true,
  "data": {
    "fixedParking": {
      "id": "uuid",
      "buildingId": "uuid",
      "spotNumber": "P-45",
      "floor": -2,
      "section": "A",
      "type": "FIXED",
      "isAvailable": false,
      "assignedToApartmentId": "uuid",
      "notes": "Cerca del ascensor",
      "createdAt": "2025-01-01T00:00:00Z",
      "updatedAt": "2025-01-01T00:00:00Z"
    },
    "visitorParkingAvailable": 3,
    "visitorParkingTotal": 10
  },
  "timestamp": "2026-03-10T10:30:00Z"
}
```

### GET /parking/building/:buildingId/visitor-availability?date=

Obtener disponibilidad de parqueaderos de visitas.

**Query Params**:
- date: ISO date

**Response**: Array de ParkingSpot

### POST /parking/visitor-reservations

Crear reserva de parqueadero de visita.

**Request**:
```json
{
  "tenantId": "uuid",
  "parkingSpotId": "uuid",
  "visitorName": "Jane Doe",
  "vehiclePlate": "AB-1234",
  "reservationDate": "2026-03-15T00:00:00Z",
  "startTime": "10:00",
  "endTime": "18:00"
}
```

**Response**: Entidad VisitorParkingReservation

### GET /parking/tenant/:tenantId/visitor-reservations

Obtener reservas de parqueadero del tenant.

**Response**: Array de VisitorParkingReservation

---

## Maintenance Endpoints

### GET /maintenance/tenant/:tenantId

Obtener solicitudes del arrendatario.

**Response**: Array de MaintenanceRequest

### GET /maintenance/:id

Obtener solicitud por ID.

**Response**: Entidad MaintenanceRequest

### POST /maintenance

Crear solicitud de mantenimiento.

**Request**:
```json
{
  "apartmentId": "uuid",
  "title": "Fuga de agua",
  "description": "Hay una fuga en el baño principal",
  "category": "PLUMBING",
  "priority": "HIGH",
  "imageUrls": ["https://..."]
}
```

**Response**: Entidad MaintenanceRequest

### PUT /maintenance/:id

Actualizar solicitud.

**Request**: Partial<MaintenanceRequest>

**Response**: Entidad MaintenanceRequest actualizada

### PATCH /maintenance/:id/cancel

Cancelar solicitud.

**Response**:
```json
{
  "success": true,
  "message": "Request cancelled",
  "timestamp": "2026-03-10T10:30:00Z"
}
```

---

## Home Assistant Endpoints

### GET /home-assistant/guides

Obtener todas las guías.

**Response**: Array de HomeGuide

### GET /home-assistant/guides?category=

Filtrar guías por categoría.

**Query Params**:
- category: APPLIANCES | UTILITIES | EMERGENCY | MAINTENANCE | GENERAL

**Response**: Array de HomeGuide

### GET /home-assistant/guides/:id

Obtener guía por ID.

**Response**: Entidad HomeGuide

### GET /home-assistant/guides/search?q=

Buscar guías.

**Query Params**:
- q: search term

**Response**: Array de HomeGuide

---

## Timeline Endpoints

### GET /timeline/tenant/:tenantId/recent?limit=

Obtener eventos recientes.

**Query Params**:
- limit (default: 10): number

**Response**: Array de TimelineEvent

### GET /timeline/tenant/:tenantId/upcoming?limit=

Obtener próximos eventos.

**Query Params**:
- limit (default: 10): number

**Response**: Array de TimelineEvent

### GET /timeline/tenant/:tenantId

Obtener todos los eventos.

**Response**: Array de TimelineEvent

---

## Error Codes

### HTTP Status Codes

- `200 OK`: Success
- `201 Created`: Resource created
- `400 Bad Request`: Validation error
- `401 Unauthorized`: Not authenticated
- `403 Forbidden`: Not authorized
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

### Custom Error Codes (opcional)

```json
{
  "success": false,
  "message": "Custom error message",
  "errorCode": "TENANT_NOT_FOUND",
  "timestamp": "2026-03-10T10:30:00Z"
}
```

---

## Authentication

Todas las rutas (excepto /auth/*) requieren:

```
Authorization: Bearer <JWT_TOKEN>
```

El token debe incluir:
- userId
- role
- expiresAt

---

## Rate Limiting (Recomendado)

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1678450800
```

---

## CORS Configuration

```
Access-Control-Allow-Origin: http://localhost:4200 (dev)
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

---

Este contrato asegura la correcta integración entre frontend y backend.
