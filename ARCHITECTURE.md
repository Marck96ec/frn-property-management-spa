# 🏗️ ARQUITECTURA TÉCNICA - PropTech SPA

## Decisiones Arquitectónicas

### 1. Standalone Components

**Decisión**: Usar standalone components en lugar de NgModules tradicionales.

**Razones**:
- Simplifica la estructura del proyecto
- Reduce boilerplate code
- Mejora tree-shaking
- Facilita lazy loading
- Es el futuro de Angular

**Implementación**:
```typescript
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {}
```

---

### 2. Signals para Estado Reactivo

**Decisión**: Usar Angular Signals para estado reactivo en lugar de BehaviorSubject.

**Razones**:
- Sintaxis más limpia
- Mejor performance
- Integración nativa con Angular
- Detección de cambios más eficiente

**Implementación**:
```typescript
export class DashboardComponent {
  dashboard = signal<DashboardSummary | null>(null);
  isLoading = signal(true);

  // En el template
  // {{ dashboard()?.tenant.firstName }}
}
```

---

### 3. Functional Guards e Interceptors

**Decisión**: Usar functional guards/interceptors en lugar de class-based.

**Razones**:
- Menos código
- Más composables
- Mejor tree-shaking
- Enfoque funcional moderno

**Implementación**:
```typescript
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  return authService.isAuthenticated();
};
```

---

### 4. Arquitectura por Capas

**Decisión**: Separar el código en capas (Presentation, Application, Data Access, Domain).

**Razones**:
- Separación de responsabilidades clara
- Facilita testing
- Código más mantenible
- Escalabilidad

**Capas**:
- **Presentation**: Components, Templates
- **Application**: Services, Business Logic
- **Data Access**: API Services, HTTP
- **Domain**: Models, Interfaces, Enums

---

### 5. Inyección de Dependencias con inject()

**Decisión**: Usar función inject() en lugar de constructor injection.

**Razones**:
- Sintaxis más concisa
- Permite inyección en funciones
- Más flexible
- Mejor con functional approach

**Implementación**:
```typescript
export class MyComponent {
  private readonly apiService = inject(MyApiService);
  private readonly router = inject(Router);
}
```

---

## Patrones de Diseño Aplicados

### 1. Repository Pattern (API Services)

Abstracción sobre HTTP para acceso a datos.

```typescript
@Injectable({ providedIn: 'root' })
export class TenantApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/tenants`;

  getDashboard(id: string): Observable<ApiResponse<DashboardSummary>> {
    return this.http.get<ApiResponse<DashboardSummary>>(
      `${this.baseUrl}/${id}/dashboard`
    );
  }
}
```

### 2. Facade Pattern (Auth Service)

Simplifica la interacción con múltiples servicios.

```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(
    private tokenService: TokenService,
    private router: Router
  ) {}

  login(response: LoginResponse): void {
    this.tokenService.setToken(response.token);
    // ... más lógica
    this.router.navigate(['/dashboard']);
  }
}
```

### 3. Strategy Pattern (Guards)

Diferentes estrategias de protección de rutas.

```typescript
// authGuard: Verifica autenticación
// roleGuard: Verifica roles específicos
// tenantGuard: Verifica que sea tenant
```

### 4. Interceptor Pattern (Cross-cutting Concerns)

Manejo centralizado de concerns transversales.

```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(TokenService).getToken();
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }
  return next(req);
};
```

---

## Flujo de Datos

### 1. Flujo de Autenticación

```
User Input (Login Form)
  ↓
LoginComponent
  ↓
AuthApiService.login()
  ↓
HTTP Request → Backend API
  ↓
AuthInterceptor (no aplica en login)
  ↓
Response
  ↓
AuthService.login() (guarda token y user)
  ↓
Navigate to Dashboard
```

### 2. Flujo de Carga de Dashboard

```
DashboardComponent.ngOnInit()
  ↓
TenantApiService.getDashboardSummary()
  ↓
AuthInterceptor (agrega token)
  ↓
HTTP Request → Backend API
  ↓
ErrorInterceptor (maneja errores)
  ↓
LoadingInterceptor (controla loading state)
  ↓
Response
  ↓
Signal.set(data)
  ↓
Template se actualiza automáticamente
```

---

## Gestión de Estado

### Niveles de Estado

**1. Component State (Local)**
```typescript
// Estado local del componente usando signals
isLoading = signal(false);
selectedItem = signal<Item | null>(null);
```

**2. Service State (Shared)**
```typescript
// Estado compartido entre componentes
@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(null);
}
```

**3. API State (Server)**
```typescript
// Estado sincronizado con backend
apiService.getData().subscribe(data => {
  localState.set(data);
});
```

---

## Manejo de Errores

### Estrategia Multi-nivel

**1. Interceptor Level**
```typescript
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Manejo global de errores
      notificationService.showError(error.message);
      return throwError(() => error);
    })
  );
};
```

**2. Service Level**
```typescript
getData(): Observable<T> {
  return this.http.get<T>(url).pipe(
    catchError(error => {
      // Manejo específico del servicio
      console.error('Service error:', error);
      return throwError(() => error);
    })
  );
}
```

**3. Component Level**
```typescript
loadData(): void {
  this.service.getData().subscribe({
    next: (data) => this.data.set(data),
    error: (error) => {
      // Manejo específico del componente
      this.errorMessage.set('Error loading data');
    }
  });
}
```

---

## Performance y Optimización

### 1. Lazy Loading

Todas las rutas de features usan lazy loading:

```typescript
{
  path: 'tenant',
  loadComponent: () =>
    import('./layouts/tenant-layout/tenant-layout.component')
      .then(m => m.TenantLayoutComponent)
}
```

### 2. OnPush Change Detection

Componentes presentacionales usan OnPush:

```typescript
@Component({
  selector: 'app-score-widget',
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### 3. TrackBy en ngFor

```typescript
@for (item of items; track item.id) {
  <div>{{ item.name }}</div>
}
```

---

## Testing Strategy

### 1. Unit Tests

- Servicios aislados
- Lógica de componentes
- Guards y interceptors
- Pipes y directivas

### 2. Integration Tests

- Componentes con servicios
- Flujos completos de features
- API mocking

### 3. E2E Tests

- Flujos críticos de usuario
- Login y navegación
- Formularios importantes

---

## Seguridad

### 1. Authentication

- JWT tokens en localStorage
- Refresh token rotation
- Token expiration check

### 2. Authorization

- Role-based guards
- Route protection
- API authorization headers

### 3. Input Validation

- Reactive forms con validators
- Sanitización de HTML
- XSS prevention

### 4. API Security

- CORS configuration
- CSRF protection (si aplica)
- Rate limiting (backend)

---

## Escalabilidad

### Preparado para Escalar

**1. State Management**
- Fácil migración a NgRx/Signal Store si es necesario
- Arquitectura preparada para estado complejo

**2. Micro-frontends**
- Standalone components facilitan modularización
- Posible separación en múltiples apps

**3. Internacionalización**
- Estructura preparada para i18n
- Textos centralizados

**4. Theming**
- CSS variables para temas
- Dark mode ready

---

## Deployment

### Build para Producción

```bash
npm run build
# Output: dist/frn-property-management-spa
```

### Optimizaciones Automáticas

- Minification
- Uglification
- Tree-shaking
- Lazy loading
- AOT compilation

### Configuración de Servidor

**nginx.conf**:
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## Monitoreo y Logging

### 1. Error Tracking

Integración con servicios como Sentry:

```typescript
// En errorInterceptor
if (environment.production) {
  Sentry.captureException(error);
}
```

### 2. Analytics

Integración con Google Analytics:

```typescript
router.events.subscribe(event => {
  if (event instanceof NavigationEnd) {
    gtag('config', 'GA_ID', { page_path: event.url });
  }
});
```

---

## Convenciones de Código

### Naming Conventions

- **Components**: PascalCase, sufijo Component
- **Services**: PascalCase, sufijo Service
- **Interfaces**: PascalCase
- **Enums**: PascalCase
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE

### File Naming

- **Components**: feature-name.component.ts
- **Services**: feature-name.service.ts
- **Models**: feature-name.model.ts
- **Enums**: feature-name.enum.ts

### Folder Structure

- Flat cuando hay pocos archivos
- Nested cuando hay muchos archivos relacionados
- Feature folders para módulos completos

---

Esta arquitectura está diseñada para ser:
- ✅ **Escalable**: Crece con el proyecto
- ✅ **Mantenible**: Fácil de entender y modificar
- ✅ **Testeable**: Preparada para testing completo
- ✅ **Performante**: Optimizada desde el inicio
- ✅ **Segura**: Protección en múltiples niveles
