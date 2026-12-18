import { Pencil, Plus, Users } from 'lucide-react';
import type { PermissionKey, RolePermissionItem } from '@/features/operations/masters/mastersTypes';

interface RolesPermissionsCardProps {
  roles: RolePermissionItem[];
  onAddRole: () => void;
  onEditRole: (role: RolePermissionItem) => void;
  onTogglePermission: (roleId: string, permission: PermissionKey) => void;
}

const PERMISSION_LABELS: Array<{ key: PermissionKey; label: string }> = [
  { key: 'read', label: 'Read' },
  { key: 'write', label: 'Write' },
  { key: 'approve', label: 'Approve' },
];

const RolesPermissionsCard = ({
  roles,
  onAddRole,
  onEditRole,
  onTogglePermission,
}: RolesPermissionsCardProps) => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">
            Roles &amp; Permissions
          </h2>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Define access control for system modules
          </p>
        </div>

        <button
          type="button"
          onClick={onAddRole}
          className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Role</span>
        </button>
      </div>

      <div className="space-y-3">
        {roles.map((role) => (
          <div
            key={role.id}
            className="rounded-xl border border-gray-200/80 p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-[#60337C]" />
                <span className="text-xs font-bold text-gray-800">
                  {role.roleName}
                </span>
              </div>

              <button
                type="button"
                aria-label={`Edit ${role.roleName}`}
                onClick={() => onEditRole(role)}
                className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-[#60337C]"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-lg">
              {PERMISSION_LABELS.map(({ key, label }) => (
                <label
                  key={key}
                  className="inline-flex items-center gap-2 text-xs text-gray-700 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={role.permissions[key]}
                    onChange={() => onTogglePermission(role.id, key)}
                    className="w-3.5 h-3.5 rounded border-gray-300 accent-[#60337C]"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RolesPermissionsCard;
