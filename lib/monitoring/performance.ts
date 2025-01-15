import * as Sentry from '@sentry/nextjs';

/**
 * Performance Monitoring Utility
 * Provides functions for tracking performance metrics using Sentry
 *
 * Features:
 * - Custom transaction tracking
 * - Performance measurements
 * - Error context enrichment
 * - User interaction monitoring
 */

/**
 * Start a new transaction for performance monitoring
 */
export function startTransaction(
  name: string,
  op: string,
  data?: Record<string, unknown>
) {
  console.log('[Performance] Starting transaction:', {
    name,
    op,
    data,
    timestamp: new Date().toISOString()
  });

  const transaction = Sentry.startTransaction({
    name,
    op,
    data: {
      ...data,
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString()
    }
  });

  // Set the transaction as the current span
  Sentry.getCurrentHub().configureScope(scope => {
    scope.setSpan(transaction);
  });

  return transaction;
}

/**
 * Create a child span for more detailed performance tracking
 */
export function createSpan(
  name: string,
  op: string,
  data?: Record<string, unknown>
) {
  const parentSpan = Sentry.getCurrentHub().getScope()?.getSpan();

  if (!parentSpan) {
    console.warn('[Performance] No parent span found for:', name);
    return null;
  }

  console.log('[Performance] Creating child span:', {
    name,
    op,
    data,
    timestamp: new Date().toISOString()
  });

  return parentSpan.startChild({
    op,
    description: name,
    data: {
      ...data,
      timestamp: new Date().toISOString()
    }
  });
}

/**
 * Track a specific performance metric
 */
export function trackMetric(
  name: string,
  value: number,
  unit: string,
  tags?: Record<string, string>
) {
  console.log('[Performance] Tracking metric:', {
    name,
    value,
    unit,
    tags,
    timestamp: new Date().toISOString()
  });

  Sentry.metrics.increment(
    name,
    value,
    {
      unit,
      ...tags,
      environment: process.env.NODE_ENV
    }
  );
}

/**
 * Monitor React component render performance
 */
export function trackComponentRender(
  componentName: string,
  startTime: number
) {
  const duration = performance.now() - startTime;

  console.log('[Performance] Component render duration:', {
    componentName,
    duration,
    timestamp: new Date().toISOString()
  });

  trackMetric(
    'react.render.duration',
    duration,
    'millisecond',
    { component: componentName }
  );
}

/**
 * Track API request performance
 */
export function trackAPIRequest(
  endpoint: string,
  method: string,
  startTime: number,
  status?: number,
  error?: Error
) {
  const duration = performance.now() - startTime;

  console.log('[Performance] API request duration:', {
    endpoint,
    method,
    duration,
    status,
    error,
    timestamp: new Date().toISOString()
  });

  trackMetric(
    'api.request.duration',
    duration,
    'millisecond',
    {
      endpoint,
      method,
      status: status?.toString() || 'unknown',
      success: (!error).toString()
    }
  );

  if (error) {
    Sentry.captureException(error, {
      tags: {
        endpoint,
        method,
        duration: duration.toString()
      }
    });
  }
}

/**
 * Track user interaction performance
 */
export function trackUserInteraction(
  action: string,
  target: string,
  duration?: number
) {
  console.log('[Performance] User interaction:', {
    action,
    target,
    duration,
    timestamp: new Date().toISOString()
  });

  if (duration) {
    trackMetric(
      'user.interaction.duration',
      duration,
      'millisecond',
      {
        action,
        target
      }
    );
  }

  // Track interaction frequency
  trackMetric(
    'user.interaction.count',
    1,
    'count',
    {
      action,
      target
    }
  );
}