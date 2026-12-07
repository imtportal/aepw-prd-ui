import { HttpErrorResponse } from '@angular/common/http';

interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  errorCode?: string;
  errors?: string[];
}

export function getApiErrorMessage(error: unknown): string | null {
  if (!(error instanceof HttpErrorResponse)) {
    return null;
  }

  const response = error.error as ApiErrorResponse | null;

  if (!response || typeof response !== 'object') {
    return null;
  }

  // Validation details take priority over the generic message.
  if (Array.isArray(response.errors)) {
    const messages = response.errors.filter(
      (item): item is string => typeof item === 'string' && item.trim().length > 0,
    );

    if (messages.length > 0) {
      return messages.join(' ');
    }
  }

  const message = response.message?.trim();

  return message || null;
}
