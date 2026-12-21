import type {
  MasterConfigItem,
  MasterLabelItem,
  PermissionKey,
  RolePermissionItem,
} from './mastersTypes';

/** Toggles the `enabled` state of a MasterConfigItem matching `id`. */
export function toggleConfigItem(
  items: MasterConfigItem[],
  id: string
): MasterConfigItem[] {
  return items.map((item) =>
    item.id === id ? { ...item, enabled: !item.enabled } : item
  );
}

/** Inserts a new labeled item or updates an existing item's label. */
export function upsertLabelItem<T extends MasterLabelItem>(
  items: T[],
  label: string,
  editId?: string | null,
  createExtras?: () => Omit<T, 'id' | 'label'>
): T[] {
  const trimmed = label.trim();
  if (!trimmed) return items;

  if (editId) {
    return items.map((item) =>
      item.id === editId ? { ...item, label: trimmed } : item
    );
  }

  const extras = createExtras ? createExtras() : ({} as Omit<T, 'id' | 'label'>);
  const newItem = {
    id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label: trimmed,
    ...extras,
  } as T;

  return [...items, newItem];
}

/** Removes any item matching `id`. */
export function removeMasterItem<T extends { id: string }>(
  items: T[],
  id: string
): T[] {
  return items.filter((item) => item.id !== id);
}

/** Toggles a Read / Write / Approve permission checkbox on a role. */
export function toggleRolePermissionFlag(
  roles: RolePermissionItem[],
  roleId: string,
  permission: PermissionKey
): RolePermissionItem[] {
  return roles.map((role) =>
    role.id === roleId
      ? {
          ...role,
          permissions: {
            ...role.permissions,
            [permission]: !role.permissions[permission],
          },
        }
      : role
  );
}
