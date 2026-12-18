import { describe, expect, it } from 'vitest';
import {
  INITIAL_PARKING_CATEGORIES,
  INITIAL_ROLE_PERMISSIONS,
  INITIAL_UNIT_CONFIGURATIONS,
} from '@/features/operations/masters/mastersSampleData';
import {
  removeMasterItem,
  toggleConfigItem,
  toggleRolePermissionFlag,
  upsertLabelItem,
} from '@/features/operations/masters/mastersUtils';

describe('mastersUtils', () => {
  it('toggles configuration item enabled state by id', () => {
    const updated = toggleConfigItem(INITIAL_UNIT_CONFIGURATIONS, 'unit-1rk');
    expect(updated.find((item) => item.id === 'unit-1rk')?.enabled).toBe(false);
    expect(updated.find((item) => item.id === 'unit-1bhk')?.enabled).toBe(true);
  });

  it('inserts new items and updates existing items cleanly', () => {
    const added = upsertLabelItem(INITIAL_PARKING_CATEGORIES, 'VIP');
    expect(added).toHaveLength(3);
    expect(added[2].label).toBe('VIP');

    const edited = upsertLabelItem(added, 'VIP Exclusive', added[2].id);
    expect(edited).toHaveLength(3);
    expect(edited[2].label).toBe('VIP Exclusive');
  });

  it('removes items cleanly by id', () => {
    const remaining = removeMasterItem(
      INITIAL_PARKING_CATEGORIES,
      'park-cat-regular'
    );
    expect(remaining).toHaveLength(1);
    expect(remaining[0].label).toBe('Premium');
  });

  it('toggles read/write/approve permission flags per role', () => {
    const updated = toggleRolePermissionFlag(
      INITIAL_ROLE_PERMISSIONS,
      'role-sales-exec',
      'read'
    );
    expect(
      updated.find((r) => r.id === 'role-sales-exec')?.permissions
    ).toEqual({
      read: true,
      write: false,
      approve: false,
    });
  });
});
