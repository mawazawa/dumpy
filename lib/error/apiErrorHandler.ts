import { NextResponse } from 'next/server';
import { logError } from '@/components/error/GlobalErrorBoundary';

/**
 * Custom API Error class with additional context
 */
export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public code: string,
    public context?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'APIError';

    // Log the error creation
    console.error('[APIError] New API error created:', {
      message,
      statusCode,
      code,
      context,
      timestamp: new Date().toISOString()
    });
  }
}

/**
 * Error codes mapping for consistent error handling
 */
export const ErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  AI_PROVIDER_ERROR: 'AI_PROVIDER_ERROR',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
} as const;

/**
 * Type for error response structure
 */
interface ErrorResponse {
  error: {
    message: string;
    code: string;
    details?: Record<string, unknown>;
  };
}

/**
 * Handles API errors and returns appropriate responses
 * @param error - The error to handle
 * @param context - Additional context for error logging
 */
export function handleAPIError(
  error: unknown,
  context?: Record<string, unknown>
): NextResponse<ErrorResponse> {
  console.error('[APIErrorHandler] Processing error:', {
    error,
    context,
    timestamp: new Date().toISOString()
  });

  // Handle known API errors
  if (error instanceof APIError) {
    logError(error, { ...context, apiErrorContext: error.context });

    return NextResponse.json(
      {
        error: {
          message: error.message,
          code: error.code,
          details: error.context
        }
      },
      { status: error.statusCode }
    );
  }

  // Handle validation errors
  if (error instanceof Error && error.name === 'ValidationError') {
    logError(error, context);

    return NextResponse.json(
      {
        error: {
          message: 'Validation error occurred',
          code: ErrorCodes.VALIDATION_ERROR,
          details: { originalError: error.message }
        }
      },
      { status: 400 }
    );
  }

  // Handle unknown errors
  const unknownError = error instanceof Error ? error : new Error('Unknown error occurred');
  logError(unknownError, context);

  return NextResponse.json(
    {
      error: {
        message: 'An unexpected error occurred',
        code: ErrorCodes.INTERNAL_SERVER_ERROR,
        details: {
          message: unknownError.message
        }
      }
    },
    { status: 500 }
  );
}

/**
 * Creates a new API error with the specified parameters
 */
export function createAPIError(
  message: string,
  statusCode: number,
  code: keyof typeof ErrorCodes,
  context?: Record<string, unknown>
): APIError {
  console.log('[APIErrorHandler] Creating new API error:', {
    message,
    statusCode,
    code,
    context,
    timestamp: new Date().toISOString()
  });

  return new APIError(message, statusCode, ErrorCodes[code], context);
}

/**
 * Utility to handle rate limiting errors
 */
export function createRateLimitError(context?: Record<string, unknown>): APIError {
  return createAPIError(
    'Rate limit exceeded. Please try again later.',
    429,
    'RATE_LIMIT_EXCEEDED',
    context
  );
}

/**
 * Utility to handle AI provider errors
 */
export function createAIProviderError(
  providerName: string,
  originalError: Error,
  context?: Record<string, unknown>
): APIError {
  return createAPIError(
    `Error communicating with AI provider: ${originalError.message}`,
    502,
    'AI_PROVIDER_ERROR',
    {
      provider: providerName,
      originalError: originalError.message,
      ...context
    }
  );
}