import { ApiResponse } from '@core/models/api-response.model';

/**
 * Envuelve datos en la estructura ApiResponse estándar con un delay simulado.
 */
export function mockResponse<T>(data: T, message = 'OK'): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: new Date(),
  };
}

export function mockErrorResponse(message: string, status = 400): ApiResponse<never> {
  return {
    success: false,
    message,
    errors: {},
    timestamp: new Date(),
  };
}
