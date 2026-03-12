# 🏢 PropTech Rental Platform - Angular SPA

Plataforma B2B de gestión de arriendos de departamentos construida con Angular moderno, siguiendo principios SOLID, Clean Code y arquitectura enterprise.

---

## 📋 Tabla de Contenidos

- [Visión del Producto](#visión-del-producto)
- [Arquitectura](#arquitectura)
- [Stack Tecnológico](#stack-tecnológico)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación y Configuración](#instalación-y-configuración)
- [Principios de Diseño](#principios-de-diseño)
- [Módulos y Funcionalidades](#módulos-y-funcionalidades)
- [Roadmap](#roadmap)
- [Guía de Desarrollo](#guía-de-desarrollo)

---

## 🎯 Visión del Producto

### Portal Administrativo
Panel de control empresarial para inmobiliarias y administradores de edificios que permite:
- Gestión completa de edificios y departamentos
- Administración de contratos y arrendatarios
- Control de pagos y servicios básicos
- Mantenimiento y documentación
- Métricas y reportes

### Portal del Arrendatario
Aplicación que acompaña al arrendatario en la gestión de su hogar, ofreciendo:
- Vista 360° del estado del arriendo
- Score de cumplimiento visible y accionable
- Transparencia total en pagos y servicios
- Asistente del hogar con guías útiles
- Gestión autónoma de solicitudes

**Objetivo**: Que el arrendatario sienta que la aplicación lo ayuda, resuelve y acompaña.

---

## 🏗️ Arquitectura

### Arquitectura por Capas Frontend

```
┌─────────────────────────────────────────┐
│      PRESENTATION LAYER                 │
│  Components, Templates, Directives      │
│  - Smart Components (Containers)        │
│  - Dumb Components (Presentational)     │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│      APPLICATION LAYER                  │
│  Services, State Management             │
│  - Facade Services                      │
│  - Business Logic                       │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│      DATA ACCESS LAYER                  │
│  API Services, Repositories             │
│  - HTTP Services                        │
│  - Cache Services                       │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│      DOMAIN LAYER                       │
│  Models, Interfaces, Types              │
│  - Entities                             │
│  - DTOs                                 │
└─────────────────────────────────────────┘
```

### Principios SOLID Aplicados

**Single Responsibility Principle (SRP)**
- Cada componente tiene una única responsabilidad
- Servicios especializados por dominio
- Separación clara entre UI, lógica y datos

**Open/Closed Principle (OCP)**
- Componentes extensibles mediante composition
- Guards e interceptors configurables
- Interfaces para abstraer implementaciones

**Liskov Substitution Principle (LSP)**
- Contratos claros mediante interfaces TypeScript
- Herencia solo cuando hay verdadera relación

**Interface Segregation Principle (ISP)**
- Interfaces pequeñas y específicas
- No forzar implementaciones innecesarias

**Dependency Inversion Principle (DIP)**
- Inyección de dependencias nativa
- Componentes dependen de abstracciones
- No acoplamiento directo a implementaciones

---

## 💻 Stack Tecnológico

- **Framework**: Angular 18+
- **Language**: TypeScript 5.4+
- **Architecture**: Standalone Components
- **Routing**: Angular Router con Lazy Loading
- **HTTP**: HttpClient con Interceptors
- **State**: Angular Signals
- **Styling**: SCSS con arquitectura modular
- **Forms**: Reactive Forms y Template-driven Forms

---

## 📁 Estructura del Proyecto

```
src/app/
├── core/                      # Singleton services y funcionalidades core
│   ├── auth/
│   │   ├── guards/           # Auth, Role, Tenant guards
│   │   ├── interceptors/     # Auth, Error, Loading interceptors
│   │   └── services/         # Auth, Token, Session services
│   ├── services/             # Notification, Loading services
│   └── models/               # Core models (ApiResponse)
│
├── shared/                    # Componentes y utilidades reutilizables
│   ├── components/
│   │   ├── ui/               # Button, Card, Badge, Modal, etc.
│   │   └── widgets/          # StatsCard, ScoreWidget, Timeline, etc.
│   ├── directives/
│   ├── pipes/
│   └── utils/
│
├── layouts/                   # Application shells
│   ├── auth-layout/
│   ├── tenant-layout/
│   └── admin-layout/
│
├── features/                  # Feature modules (lazy loaded)
│   ├── auth/
│   │   └── pages/login/
│   ├── tenant/
│   │   ├── dashboard/
│   │   ├── contract/
│   │   ├── account-status/
│   │   ├── utilities/
│   │   ├── parking/
│   │   ├── timeline/
│   │   ├── support/
│   │   └── home-assistant/
│   └── admin/
│       ├── dashboard/
│       ├── buildings/
│       ├── apartments/
│       └── ...
│
├── domain/                    # Domain models y business entities
│   ├── entities/             # Company, Building, Apartment, Tenant, etc.
│   ├── dtos/                 # Data Transfer Objects
│   └── enums/                # UserRole, PaymentStatus, etc.
│
├── data-access/               # API services
│   └── api/                  # Auth, Tenant, Contract, Billing APIs
│
├── app.routes.ts             # Routing configuration
├── app.config.ts             # Application configuration
└── app.component.ts          # Root component
```

---

## ⚙️ Instalación y Configuración

### Requisitos Previos
- Node.js 18+ y npm
- Angular CLI 18+

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd frn-property-management-spa

# Instalar dependencias
npm install

# Configurar environment
# Editar src/environments/environment.development.ts con tu API base URL
```

### Configuración de Environment

```typescript
// src/environments/environment.development.ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api',  // Cambiar según tu backend
  apiTimeout: 30000
};
```

### Ejecución

```bash
# Desarrollo
npm start
# La aplicación estará disponible en http://localhost:4200

# Producción
npm run build
```

---

## 🎨 Principios de Diseño

### Clean Code
- Nombres claros y semánticos
- Funciones pequeñas con una sola responsabilidad
- Sin duplicación de lógica
- Código auto-explicativo sin comentarios redundantes

### Separation of Concerns
- **Smart Components**: Manejan lógica y estado
- **Dumb Components**: Solo presentación, reciben datos por @Input
- **Services**: Lógica de negocio y acceso a datos
- **Guards**: Protección de rutas
- **Interceptors**: Cross-cutting concerns

### Arquitectura de Componentes

```typescript
// ✅ CORRECTO: Smart Component (Container)
@Component({...})
export class DashboardComponent {
  dashboard = signal<DashboardSummary | null>(null);
  
  constructor(private apiService: TenantApiService) {}
  
  ngOnInit() {
    this.loadData();
  }
}

// ✅ CORRECTO: Dumb Component (Presentational)
@Component({...})
export class ScoreWidgetComponent {
  @Input() score!: TenantScore;
  @Output() scoreClick = new EventEmitter<void>();
}
```

---

## 📦 Módulos y Funcionalidades

### MVP (Fase 1)

**Autenticación**
- ✅ Login con email/password
- ✅ Token management con JWT
- ✅ Guards para protección de rutas

**Portal Arrendatario**
- ✅ Dashboard con vista 360°
- Score del arrendatario
- Estado de cuenta
- Servicios básicos
- Mi parqueadero
- Historial de eventos
- Solicitudes de soporte
- Asistente del hogar

**Portal Admin (básico)**
- Dashboard con métricas
- Gestión de edificios
- Gestión de departamentos
- Gestión de arrendatarios
- Gestión de contratos

### Fase 2

**Avanzado**
- Score con algoritmo refinado
- Reservas de parqueadero de visitas
- Home assistant con IA
- Reportes y analytics
- Notificaciones push
- Dark mode
- PWA capabilities

---

## 🛠️ Guía de Desarrollo

### Crear un Nuevo Feature

```bash
# Crear estructura de feature
mkdir -p src/app/features/mi-feature/pages/mi-pagina

# Crear componente standalone
ng generate component features/mi-feature/pages/mi-pagina --standalone
```

### Crear un Servicio API

```typescript
// src/app/data-access/api/mi-api.service.ts
@Injectable({ providedIn: 'root' })
export class MiApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/mi-recurso`;

  getAll(): Observable<ApiResponse<MiEntidad[]>> {
    return this.http.get<ApiResponse<MiEntidad[]>>(`${this.baseUrl}`);
  }
}
```

### Agregar una Ruta

```typescript
// src/app/app.routes.ts
{
  path: 'tenant/mi-feature',
  loadComponent: () =>
    import('./features/tenant/mi-feature/pages/mi-pagina.component').then(
      (m) => m.MiPaginaComponent
    ),
  canActivate: [authGuard, tenantGuard]
}
```

### Crear un Modelo

```typescript
// src/app/domain/entities/mi-entidad.model.ts
export interface MiEntidad {
  id: string;
  nombre: string;
  descripcion: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 📡 Consumo de API REST

### Configuración Base

Todos los servicios API extienden el patrón:

```typescript
@Injectable({ providedIn: 'root' })
export class MiApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/recurso`;

  get(id: string): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(`${this.baseUrl}/${id}`);
  }

  create(data: T): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}`, data);
  }
}
```

### Interceptors Activos

1. **AuthInterceptor**: Agrega token JWT automáticamente
2. **ErrorInterceptor**: Manejo centralizado de errores HTTP
3. **LoadingInterceptor**: Control global de estado de carga

---

## 🔐 Seguridad

- Tokens JWT almacenados en localStorage
- Guards para protección de rutas por rol
- Interceptor para validación de tokens expirados
- Manejo seguro de sesiones
- Validación de inputs en formularios

---

## 🚀 Next Steps

1. Implementar módulos restantes del portal arrendatario
2. Completar portal administrativo
3. Agregar tests unitarios y e2e
4. Implementar state management avanzado si es necesario
5. Optimizar performance y bundle size
6. Implementar PWA capabilities
7. Agregar internacionalización (i18n)

---

## 📝 Notas de Implementación

### Backend API Expected

El frontend espera un backend REST con endpoints como:

```
POST /api/auth/login
GET  /api/tenants/:id/dashboard
GET  /api/contracts/tenant/:tenantId/current
GET  /api/billing/tenant/:tenantId/pending
GET  /api/utilities/tenant/:tenantId/current
GET  /api/parking/tenant/:tenantId/summary
GET  /api/timeline/tenant/:tenantId/recent
POST /api/maintenance
GET  /api/home-assistant/guides
```

Todos los responses deben seguir el formato:

```typescript
{
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
  timestamp: Date;
}
```

---

## 👥 Contribución

1. Seguir la estructura de carpetas establecida
2. Respetar principios SOLID y Clean Code
3. Crear componentes standalone
4. Usar signals para estado reactivo
5. Tipado fuerte con TypeScript
6. Comentarios solo cuando sea necesario
7. Tests para lógica crítica

---

## 📄 Licencia

Propietario - Todos los derechos reservados

---

## 📧 Contacto

Para preguntas o soporte, contactar al equipo de desarrollo.

---

**Versión**: 1.0.0  
**Última actualización**: Marzo 2026
