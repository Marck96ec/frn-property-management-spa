import { UserRole } from '@domain/enums/user-role.enum';
import { LoginResponse } from '@domain/dtos/login-response.dto';

/**
 * Genera un JWT falso con payload válido para que TokenService.isTokenExpired() no lo invalide.
 * Expira en 24 horas.
 */
function generateMockJwt(): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      sub: 'tenant-001',
      email: 'maria.gonzalez@demo.com',
      role: UserRole.TENANT,
      exp: Math.floor(Date.now() / 1000) + 86400,
    })
  );
  const signature = btoa('mock-signature');
  return `${header}.${payload}.${signature}`;
}

function generateAdminMockJwt(): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      sub: 'admin-001',
      email: 'admin@proptech.cl',
      role: UserRole.ADMIN,
      exp: Math.floor(Date.now() / 1000) + 86400,
    })
  );
  const signature = btoa('mock-signature');
  return `${header}.${payload}.${signature}`;
}

export const MOCK_TENANT_LOGIN: LoginResponse = {
  token: generateMockJwt(),
  refreshToken: 'mock-refresh-token-tenant',
  expiresIn: 86400,
  user: {
    id: 'tenant-001',
    email: 'maria.gonzalez@demo.com',
    firstName: 'María',
    lastName: 'González',
    role: UserRole.TENANT,
    profileImageUrl: undefined,
  },
};

export const MOCK_ADMIN_LOGIN: LoginResponse = {
  token: generateAdminMockJwt(),
  refreshToken: 'mock-refresh-token-admin',
  expiresIn: 86400,
  user: {
    id: 'admin-001',
    email: 'admin@proptech.cl',
    firstName: 'Carlos',
    lastName: 'Ramírez',
    role: UserRole.ADMIN,
    profileImageUrl: undefined,
  },
};
