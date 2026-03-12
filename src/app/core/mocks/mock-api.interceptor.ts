import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of } from 'rxjs';
import { environment } from '@environments/environment';
import { mockResponse, mockErrorResponse } from './mock-response.helper';
import { MOCK_TENANT_LOGIN, MOCK_ADMIN_LOGIN } from './data/auth.mock';
import { MOCK_DASHBOARD_SUMMARY } from './data/dashboard.mock';
import { MOCK_CURRENT_CONTRACT, MOCK_CONTRACT_HISTORY } from './data/contract.mock';
import { MOCK_PENDING_PAYMENTS, MOCK_PAYMENT_HISTORY } from './data/billing.mock';
import { MOCK_CURRENT_UTILITIES, MOCK_UTILITY_HISTORY } from './data/utility.mock';
import { MOCK_FIXED_PARKING, MOCK_VISITOR_PARKING } from './data/parking.mock';
import { MOCK_MAINTENANCE_REQUESTS } from './data/maintenance.mock';
import { MOCK_HOME_GUIDES } from './data/home-guide.mock';
import { MOCK_RECENT_EVENTS, MOCK_UPCOMING_EVENTS } from './data/timeline.mock';

const MOCK_DELAY_MS = 400;

/**
 * Interceptor que captura todas las llamadas HTTP al apiBaseUrl y devuelve datos mock.
 * Solo se registra en modo development.
 *
 * Credenciales de prueba:
 *   - Tenant:  maria.gonzalez@demo.com / 123456
 *   - Admin:   admin@proptech.cl / admin123
 */
export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const apiBase = environment.apiBaseUrl;

  // Solo interceptar llamadas a nuestra API
  if (!req.url.startsWith(apiBase)) {
    return next(req);
  }

  const path = req.url.replace(apiBase, '');
  const method = req.method;

  const body = resolveRoute(method, path, req.body);

  if (body !== undefined) {
    return of(new HttpResponse({ status: 200, body })).pipe(delay(MOCK_DELAY_MS));
  }

  // Ruta no mockeada — dejar pasar (o devolver 404 en dev)
  console.warn(`[MockAPI] Ruta no mockeada: ${method} ${path}`);
  return of(
    new HttpResponse({
      status: 404,
      body: mockErrorResponse(`Mock no encontrado: ${method} ${path}`, 404),
    })
  ).pipe(delay(MOCK_DELAY_MS));
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function resolveRoute(method: string, path: string, body: any): unknown | undefined {
  // ─── AUTH ───────────────────────────────────────────────
  if (method === 'POST' && path === '/auth/login') {
    return handleLogin(body);
  }
  if (method === 'POST' && path === '/auth/logout') {
    return mockResponse(null, 'Sesión cerrada');
  }
  if (method === 'POST' && path === '/auth/refresh') {
    return mockResponse(MOCK_TENANT_LOGIN);
  }
  if (method === 'POST' && path === '/auth/forgot-password') {
    return mockResponse(null, 'Email de recuperación enviado');
  }

  // ─── TENANT DASHBOARD ──────────────────────────────────
  if (method === 'GET' && path.match(/^\/tenants\/[\w-]+\/dashboard$/)) {
    return mockResponse(MOCK_DASHBOARD_SUMMARY);
  }
  if (method === 'GET' && path.match(/^\/tenants\/[\w-]+$/)) {
    return mockResponse({
      id: 'tenant-001',
      firstName: 'María',
      lastName: 'González',
      email: 'maria.gonzalez@demo.com',
      phone: '+56 9 1234 5678',
      nationalId: '12.345.678-9',
      dateOfBirth: new Date('1990-05-15'),
      emergencyContact: {
        name: 'Juan González',
        phone: '+56 9 8765 4321',
        relationship: 'Hermano',
      },
      role: 'TENANT',
      profileImageUrl: undefined,
      createdAt: new Date('2025-01-10'),
      updatedAt: new Date('2025-03-01'),
    });
  }

  // ─── CONTRACTS ──────────────────────────────────────────
  if (method === 'GET' && path.match(/^\/contracts\/tenant\/[\w-]+\/current$/)) {
    return mockResponse(MOCK_CURRENT_CONTRACT);
  }
  if (method === 'GET' && path.match(/^\/contracts\/tenant\/[\w-]+\/history$/)) {
    return mockResponse(MOCK_CONTRACT_HISTORY);
  }
  if (method === 'GET' && path.match(/^\/contracts\/[\w-]+$/)) {
    return mockResponse(MOCK_CURRENT_CONTRACT);
  }

  // ─── BILLING ────────────────────────────────────────────
  if (method === 'GET' && path.match(/^\/billing\/tenant\/[\w-]+\/pending$/)) {
    return mockResponse(MOCK_PENDING_PAYMENTS);
  }
  if (method === 'GET' && path.match(/^\/billing\/tenant\/[\w-]+\/history/)) {
    return mockResponse(MOCK_PAYMENT_HISTORY);
  }
  if (method === 'GET' && path.match(/^\/billing\/tenant\/[\w-]+\/pending-amount$/)) {
    return mockResponse(650000);
  }
  if (method === 'GET' && path.match(/^\/billing\/payments\/[\w-]+$/)) {
    return mockResponse(MOCK_PAYMENT_HISTORY[0]);
  }

  // ─── UTILITIES ──────────────────────────────────────────
  if (method === 'GET' && path.match(/^\/utilities\/tenant\/[\w-]+\/current$/)) {
    return mockResponse(MOCK_CURRENT_UTILITIES);
  }
  if (method === 'GET' && path.match(/^\/utilities\/tenant\/[\w-]+\/history$/)) {
    return mockResponse(MOCK_UTILITY_HISTORY);
  }
  if (method === 'GET' && path.match(/^\/utilities\/[\w-]+$/)) {
    return mockResponse(MOCK_CURRENT_UTILITIES[0]);
  }

  // ─── PARKING ────────────────────────────────────────────
  if (method === 'GET' && path.match(/^\/parking\/tenant\/[\w-]+\/summary$/)) {
    return mockResponse({
      fixedParking: MOCK_FIXED_PARKING,
      visitorParkingAvailable: 2,
      visitorParkingTotal: 3,
    });
  }
  if (method === 'GET' && path.match(/^\/parking\/building\/[\w-]+\/visitor-availability/)) {
    return mockResponse(MOCK_VISITOR_PARKING.filter((p) => p.isAvailable));
  }
  if (method === 'POST' && path === '/parking/visitor-reservations') {
    return mockResponse({
      id: 'vres-001',
      ...body,
      status: 'PENDING',
    });
  }
  if (method === 'GET' && path.match(/^\/parking\/tenant\/[\w-]+\/visitor-reservations$/)) {
    return mockResponse([]);
  }

  // ─── MAINTENANCE ────────────────────────────────────────
  if (method === 'GET' && path.match(/^\/maintenance\/tenant\/[\w-]+$/)) {
    return mockResponse(MOCK_MAINTENANCE_REQUESTS);
  }
  if (method === 'GET' && path.match(/^\/maintenance\/[\w-]+$/)) {
    return mockResponse(MOCK_MAINTENANCE_REQUESTS[0]);
  }
  if (method === 'POST' && path === '/maintenance') {
    return mockResponse({
      id: `maint-${Date.now()}`,
      ...body,
      tenantId: 'tenant-001',
      status: 'PENDING',
      reportedDate: new Date(),
      imageUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  if (method === 'PUT' && path.match(/^\/maintenance\/[\w-]+$/)) {
    return mockResponse({ ...MOCK_MAINTENANCE_REQUESTS[0], ...body });
  }
  if (method === 'PATCH' && path.match(/^\/maintenance\/[\w-]+\/cancel$/)) {
    return mockResponse(null, 'Solicitud cancelada');
  }

  // ─── HOME ASSISTANT ────────────────────────────────────
  if (method === 'GET' && path === '/home-assistant/guides') {
    return mockResponse(MOCK_HOME_GUIDES);
  }
  if (method === 'GET' && path.match(/^\/home-assistant\/guides\/search/)) {
    return mockResponse(MOCK_HOME_GUIDES.slice(0, 2));
  }
  if (method === 'GET' && path.match(/^\/home-assistant\/guides\/[\w-]+$/)) {
    return mockResponse(MOCK_HOME_GUIDES[0]);
  }

  // ─── TIMELINE ───────────────────────────────────────────
  if (method === 'GET' && path.match(/^\/timeline\/tenant\/[\w-]+\/recent/)) {
    return mockResponse(MOCK_RECENT_EVENTS);
  }
  if (method === 'GET' && path.match(/^\/timeline\/tenant\/[\w-]+\/upcoming/)) {
    return mockResponse(MOCK_UPCOMING_EVENTS);
  }
  if (method === 'GET' && path.match(/^\/timeline\/tenant\/[\w-]+$/)) {
    return mockResponse([...MOCK_RECENT_EVENTS, ...MOCK_UPCOMING_EVENTS]);
  }

  return undefined;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function handleLogin(body: any): unknown {
  if (!body?.email || !body?.password) {
    return mockErrorResponse('Email y contraseña son requeridos');
  }

  if (body.email === 'maria.gonzalez@demo.com' && body.password === '123456') {
    return mockResponse(MOCK_TENANT_LOGIN);
  }

  if (body.email === 'admin@proptech.cl' && body.password === 'admin123') {
    return mockResponse(MOCK_ADMIN_LOGIN);
  }

  return mockErrorResponse('Credenciales inválidas');
}
