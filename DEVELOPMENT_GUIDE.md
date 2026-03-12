# 📚 GUÍA DE DESARROLLO - PropTech SPA

## Guías Prácticas para Desarrolladores

---

## 1. Crear un Nuevo Feature Module

### Paso 1: Crear Estructura de Carpetas

```bash
mkdir -p src/app/features/tenant/mi-feature/pages/mi-pagina
```

### Paso 2: Crear Componente

```bash
ng generate component features/tenant/mi-feature/pages/mi-pagina --standalone
```

### Paso 3: Crear Ruta

```typescript
// src/app/app.routes.ts
{
  path: 'tenant/mi-feature',
  loadComponent: () =>
    import('./features/tenant/mi-feature/pages/mi-pagina.component')
      .then(m => m.MiPaginaComponent),
  canActivate: [authGuard, tenantGuard]
}
```

### Paso 4: Agregar al Menú

```typescript
// src/app/layouts/tenant-layout/tenant-layout.component.ts
menuItems: MenuItem[] = [
  // ... items existentes
  { label: 'Mi Feature', icon: '🎯', route: '/tenant/mi-feature' }
];
```

---

## 2. Crear un Servicio API

### Template Base

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../core/models/api-response.model';
import { MiEntidad } from '../../domain/entities/mi-entidad.model';

@Injectable({
  providedIn: 'root'
})
export class MiApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/mi-recurso`;

  getAll(): Observable<ApiResponse<MiEntidad[]>> {
    return this.http.get<ApiResponse<MiEntidad[]>>(`${this.baseUrl}`);
  }

  getById(id: string): Observable<ApiResponse<MiEntidad>> {
    return this.http.get<ApiResponse<MiEntidad>>(`${this.baseUrl}/${id}`);
  }

  create(data: Partial<MiEntidad>): Observable<ApiResponse<MiEntidad>> {
    return this.http.post<ApiResponse<MiEntidad>>(`${this.baseUrl}`, data);
  }

  update(id: string, data: Partial<MiEntidad>): Observable<ApiResponse<MiEntidad>> {
    return this.http.put<ApiResponse<MiEntidad>>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: string): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/${id}`);
  }
}
```

---

## 3. Crear una Entidad del Dominio

### Modelo Base

```typescript
// src/app/domain/entities/mi-entidad.model.ts
export interface MiEntidad {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
```

### DTO (Data Transfer Object)

```typescript
// src/app/domain/dtos/create-mi-entidad.dto.ts
export interface CreateMiEntidadDto {
  nombre: string;
  descripcion: string;
  activo?: boolean;
}

// src/app/domain/dtos/update-mi-entidad.dto.ts
export interface UpdateMiEntidadDto {
  nombre?: string;
  descripcion?: string;
  activo?: boolean;
}
```

---

## 4. Crear un Componente Smart

### Template

```typescript
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MiApiService } from '@data-access/api/mi-api.service';
import { MiEntidad } from '@domain/entities/mi-entidad.model';

@Component({
  selector: 'app-mi-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mi-lista.component.html',
  styleUrl: './mi-lista.component.scss'
})
export class MiListaComponent implements OnInit {
  private readonly apiService = inject(MiApiService);

  items = signal<MiEntidad[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.apiService.getAll().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.items.set(response.data);
        }
      },
      error: (error) => {
        this.error.set('Error al cargar los datos');
        console.error('Error:', error);
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }

  onDelete(id: string): void {
    if (confirm('¿Está seguro de eliminar este elemento?')) {
      this.apiService.delete(id).subscribe({
        next: () => {
          this.loadItems(); // Recargar lista
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
        }
      });
    }
  }
}
```

### Template HTML

```html
<div class="container">
  <header class="page-header">
    <h1>Mi Lista</h1>
    <button class="btn-primary" (click)="onCreate()">Crear Nuevo</button>
  </header>

  @if (isLoading()) {
    <div class="loading-state">Cargando...</div>
  } @else if (error()) {
    <div class="error-state">{{ error() }}</div>
  } @else if (items().length === 0) {
    <div class="empty-state">No hay elementos</div>
  } @else {
    <div class="items-grid">
      @for (item of items(); track item.id) {
        <div class="item-card">
          <h3>{{ item.nombre }}</h3>
          <p>{{ item.descripcion }}</p>
          <div class="item-actions">
            <button (click)="onEdit(item.id)">Editar</button>
            <button (click)="onDelete(item.id)">Eliminar</button>
          </div>
        </div>
      }
    </div>
  }
</div>
```

---

## 5. Crear un Componente Dumb

### Template

```typescript
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MiEntidad } from '@domain/entities/mi-entidad.model';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-card.component.html',
  styleUrl: './item-card.component.scss'
})
export class ItemCardComponent {
  @Input({ required: true }) item!: MiEntidad;
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  onEdit(): void {
    this.edit.emit(this.item.id);
  }

  onDelete(): void {
    this.delete.emit(this.item.id);
  }
}
```

---

## 6. Trabajar con Formularios

### Reactive Form

```typescript
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MiApiService } from '@data-access/api/mi-api.service';

@Component({
  selector: 'app-mi-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './mi-form.component.html'
})
export class MiFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(MiApiService);
  private readonly router = inject(Router);

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: ['', Validators.required],
    activo: [true]
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const data = this.form.value;

    this.apiService.create(data).subscribe({
      next: () => {
        this.router.navigate(['/tenant/mi-feature']);
      },
      error: (error) => {
        console.error('Error:', error);
      }
    });
  }
}
```

### Template HTML

```html
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <div class="form-group">
    <label for="nombre">Nombre</label>
    <input
      id="nombre"
      type="text"
      formControlName="nombre"
      class="form-control"
      [class.error]="form.get('nombre')?.invalid && form.get('nombre')?.touched"
    />
    @if (form.get('nombre')?.hasError('required') && form.get('nombre')?.touched) {
      <span class="error-message">El nombre es requerido</span>
    }
  </div>

  <div class="form-group">
    <label for="descripcion">Descripción</label>
    <textarea
      id="descripcion"
      formControlName="descripcion"
      class="form-control"
    ></textarea>
  </div>

  <div class="form-group">
    <label>
      <input type="checkbox" formControlName="activo" />
      Activo
    </label>
  </div>

  <button type="submit" [disabled]="form.invalid">Guardar</button>
</form>
```

---

## 7. Crear un Guard Personalizado

```typescript
import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { MiService } from '../services/mi.service';

export const miGuard: CanActivateFn = (route, state) => {
  const miService = inject(MiService);
  const router = inject(Router);

  if (miService.checkCondition()) {
    return true;
  }

  // Redirigir si no cumple la condición
  return router.createUrlTree(['/unauthorized']);
};
```

---

## 8. Crear un Interceptor Personalizado

```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

export const miInterceptor: HttpInterceptorFn = (req, next) => {
  const miService = inject(MiService);

  // Modificar la request
  const modifiedReq = req.clone({
    setHeaders: {
      'X-Custom-Header': miService.getCustomValue()
    }
  });

  return next(modifiedReq);
};
```

---

## 9. Manejo de Estado con Signals

### Service con Estado

```typescript
import { Injectable, signal, computed } from '@angular/core';
import { MiEntidad } from '@domain/entities/mi-entidad.model';

@Injectable({
  providedIn: 'root'
})
export class MiStateService {
  // Estado
  private readonly _items = signal<MiEntidad[]>([]);
  private readonly _selectedId = signal<string | null>(null);

  // Selectores públicos (readonly)
  readonly items = this._items.asReadonly();
  readonly selectedId = this._selectedId.asReadonly();

  // Computed values
  readonly selectedItem = computed(() => {
    const id = this._selectedId();
    return this._items().find(item => item.id === id);
  });

  readonly itemCount = computed(() => this._items().length);

  // Mutaciones
  setItems(items: MiEntidad[]): void {
    this._items.set(items);
  }

  addItem(item: MiEntidad): void {
    this._items.update(current => [...current, item]);
  }

  removeItem(id: string): void {
    this._items.update(current => current.filter(item => item.id !== id));
  }

  selectItem(id: string): void {
    this._selectedId.set(id);
  }
}
```

### Uso en Componente

```typescript
export class MiComponent {
  private readonly stateService = inject(MiStateService);

  // Exponer señales
  items = this.stateService.items;
  selectedItem = this.stateService.selectedItem;
  itemCount = this.stateService.itemCount;

  onSelectItem(id: string): void {
    this.stateService.selectItem(id);
  }
}
```

---

## 10. Testing

### Unit Test de Servicio

```typescript
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MiApiService } from './mi-api.service';

describe('MiApiService', () => {
  let service: MiApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MiApiService]
    });

    service = TestBed.inject(MiApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch items', () => {
    const mockData = [{ id: '1', nombre: 'Test' }];

    service.getAll().subscribe(response => {
      expect(response.success).toBe(true);
      expect(response.data).toEqual(mockData);
    });

    const req = httpMock.expectOne(`${service['baseUrl']}`);
    expect(req.request.method).toBe('GET');
    req.flush({ success: true, data: mockData });
  });
});
```

### Unit Test de Componente

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MiComponent } from './mi.component';
import { MiApiService } from '@data-access/api/mi-api.service';
import { of } from 'rxjs';

describe('MiComponent', () => {
  let component: MiComponent;
  let fixture: ComponentFixture<MiComponent>;
  let apiService: jasmine.SpyObj<MiApiService>;

  beforeEach(async () => {
    const apiServiceSpy = jasmine.createSpyObj('MiApiService', ['getAll']);

    await TestBed.configureTestingModule({
      imports: [MiComponent],
      providers: [
        { provide: MiApiService, useValue: apiServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MiComponent);
    component = fixture.componentInstance;
    apiService = TestBed.inject(MiApiService) as jasmine.SpyObj<MiApiService>;
  });

  it('should load items on init', () => {
    const mockData = [{ id: '1', nombre: 'Test' }];
    apiService.getAll.and.returnValue(
      of({ success: true, data: mockData, timestamp: new Date() })
    );

    component.ngOnInit();

    expect(component.items()).toEqual(mockData);
  });
});
```

---

## 11. Debugging Tips

### Console Logging Efectivo

```typescript
// Development only
if (!environment.production) {
  console.log('Debug info:', data);
}

// Con contexto
console.group('API Call');
console.log('Request:', request);
console.log('Response:', response);
console.groupEnd();
```

### RxJS Debugging

```typescript
getData(): Observable<Data> {
  return this.http.get<Data>(url).pipe(
    tap(data => console.log('Data received:', data)),
    catchError(error => {
      console.error('Error occurred:', error);
      return throwError(() => error);
    })
  );
}
```

---

## 12. Best Practices Checklist

### Component
- ✅ Usa standalone components
- ✅ Separa smart y dumb components
- ✅ Usa signals para estado reactivo
- ✅ Implementa OnDestroy si tiene subscriptions
- ✅ Usa ChangeDetectionStrategy.OnPush en dumb components

### Service
- ✅ Injectable con providedIn: 'root'
- ✅ Usa inject() en lugar de constructor injection
- ✅ Retorna Observables, no Promises
- ✅ Maneja errores apropiadamente
- ✅ Tipado fuerte en todos los métodos

### Template
- ✅ Usa @if/@for en lugar de *ngIf/*ngFor
- ✅ Usa trackBy en loops
- ✅ Evita lógica compleja en templates
- ✅ Usa async pipe o signals
- ✅ Nombres semánticos en clases CSS

### Routing
- ✅ Lazy loading para todos los features
- ✅ Guards para protección de rutas
- ✅ Parámetros tipados
- ✅ Preloading strategy configurada

---

Esta guía está diseñada para acelerar el desarrollo manteniendo la calidad y consistencia del código.
