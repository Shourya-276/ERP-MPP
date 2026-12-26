export type PortalBasePath = '/sales' | '/presales' | '/tl/projects';

export function getRoleHomeRoute(role?: string | null): string {
  switch (role) {
    case 'RECEPTIONIST_2':
      return '/receptionist/ipad-view';
    case 'RECEPTIONIST':
      return '/receptionist';
    case 'SALES_EXECUTIVE':
      return '/dashboard';
    case 'ADMIN':
      return '/admin/dashboard';
    case 'OPERATIONS':
      return '/operations/dashboard';
    case 'PRESALES':
      return '/presales/dashboard';
    case 'TEAM_LEADER':
      return '/tl/dashboard';
    default:
      return '/dashboard';
  }
}

export function isRoleAllowed(
  role: string | undefined | null,
  allowedRoles: readonly string[]
): boolean {
  return Boolean(role && allowedRoles.includes(role));
}
