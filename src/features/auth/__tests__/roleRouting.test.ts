import { describe, expect, it } from 'vitest';
import { getRoleHomeRoute, isRoleAllowed } from '../utils/roleRouting';

describe('Role routing and portal access boundaries', () => {
  it('resolves home route for every ERP role', () => {
    expect(getRoleHomeRoute('PRESALES')).toBe('/presales/dashboard');
    expect(getRoleHomeRoute('TEAM_LEADER')).toBe('/tl/dashboard');
    expect(getRoleHomeRoute('SALES_EXECUTIVE')).toBe('/dashboard');
    expect(getRoleHomeRoute('OPERATIONS')).toBe('/operations/dashboard');
    expect(getRoleHomeRoute('RECEPTIONIST')).toBe('/receptionist');
    expect(getRoleHomeRoute('RECEPTIONIST_2')).toBe('/receptionist/ipad-view');
    expect(getRoleHomeRoute('ADMIN')).toBe('/admin/dashboard');
  });

  it('prevents PRESALES from accessing Sales routes and vice versa', () => {
    expect(isRoleAllowed('PRESALES', ['SALES_EXECUTIVE', 'ADMIN'])).toBe(false);
    expect(isRoleAllowed('SALES_EXECUTIVE', ['PRESALES', 'ADMIN'])).toBe(false);
    expect(isRoleAllowed('PRESALES', ['PRESALES', 'ADMIN'])).toBe(true);
    expect(isRoleAllowed('ADMIN', ['PRESALES', 'ADMIN'])).toBe(true);
  });
});
