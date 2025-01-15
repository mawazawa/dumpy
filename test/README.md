# Testing Standards & Patterns

## ⚠️ IMPORTANT: This Project Uses Vitest, NOT Jest! ⚠️

## Test Organization

```
/test
  /__tests__/        # Unit tests
  /integration/      # Integration tests
  /fixtures/         # Test data & factories
  /utils/           # Test utilities
  setup.ts          # Global test setup
```

## Test File Template

```typescript
/**
 * Component/Module Test Template
 *
 * @group unit|integration|component
 * @description What is being tested and why
 */

import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'

describe('ComponentName', () => {
  // Arrange: Setup test data and conditions
  beforeEach(() => {
    // Setup code
    console.log('[TEST] Setting up test environment')
  })

  // Act & Assert: Test cases
  it('should render successfully', () => {
    // Test implementation
    console.log('[TEST] Running test case')
  })
})
```

## Coverage Requirements
- Statements: 80%
- Branches: 70%
- Functions: 80%
- Lines: 80%

## Performance Guidelines
- Tests should complete < 1000ms
- Global timeout: 10s
- Slow test warning threshold: 1000ms

## Best Practices
1. Use descriptive test names
2. Follow AAA pattern (Arrange, Act, Assert)
3. One assertion per test
4. Use meaningful test data
5. Add console logs for debugging

## Error Testing
```typescript
it('should handle errors gracefully', async () => {
  // Arrange
  console.log('[TEST] Setting up error condition')

  // Act
  const { result } = renderHook(() => useMyHook())

  // Assert
  expect(result.current.error).toBeDefined()
})
```

## Snapshot Testing
- Use inline snapshots for small components
- Use file snapshots for complex components
- Update snapshots with `pnpm test -- -u`

## Debug Tips
1. Use `console.log` with prefixes
2. Run single test: `pnpm test ComponentName`
3. Debug mode: `pnpm test:debug`

## CI/CD Integration
- Tests run on every PR
- Coverage reports uploaded as artifacts
- Fail build if coverage thresholds not met