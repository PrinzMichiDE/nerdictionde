import { describe, it, expect } from 'vitest';
import axeCore from 'axe-core';

// Simple test to verify axe-core is available
describe('Accessibility Setup', () => {
  it('axe-core is available', () => {
    expect(typeof axeCore.run).toBe('function');
    expect(typeof axeCore.configure).toBe('function');
  });
});

// Note: Full accessibility testing requires a running app with e2e runner
// This test file serves as a placeholder for CI integration
