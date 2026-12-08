// From The New Engineering Ladder, Appendix A.7.
// tests/architecture/tenant-isolation.fitness.test.ts
import { describe, it, expect } from 'vitest';
import { getAllRegisteredModels } from '@platform/db-registry';

describe('Architectural Fitness: Multi-Tenant Data Isolation', () => {
  const EXEMPT_GLOBAL_TABLES = ['schema_migrations', 'feature_flags', 'currencies'];

  it('requires every domain table to define a non-nullable organization_id column', () => {
    const models = getAllRegisteredModels();
    expect(models.length, 'Registry returned no models').toBeGreaterThan(0);

    const violations = models
      .filter((model) => !EXEMPT_GLOBAL_TABLES.includes(model.tableName))
      .filter((model) => {
        const orgCol = model.columns.find((c) => c.name === 'organization_id');
        return !orgCol || orgCol.nullable === true;
      })
      .map((model) => model.tableName);

    expect(
      violations,
      `Guardrail Violation: Tables missing non-nullable organization_id: ${violations.join(', ')}`
    ).toEqual([]);
  });
});
