import type { DirectoryEmployee, TeamMember } from './teamsTypes';

export const AVAILABLE_TEAM_PROJECTS: string[] = [
  'Swastik Legacy',
  'Megaplex Heights',
  'Prime Residency',
  'Urban Vista',
  'Skyline Towers',
  'Project Alpha',
  'Project Beta',
];

export const EMPLOYEE_DIRECTORY: DirectoryEmployee[] = [
  {
    id: 'emp-rajesh',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    defaultRole: 'Team Lead',
    roleTitle: 'Team Lead',
  },
  {
    id: 'emp-priya',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    defaultRole: 'Senior Executive',
    roleTitle: 'Senior Executive',
  },
  {
    id: 'emp-kartik-d',
    name: 'Kartik Dwivedi',
    email: 'kartik.dwivedi@example.com',
    defaultRole: 'Manager',
    roleTitle: 'Sales Manager',
  },
  {
    id: 'emp-tushar',
    name: 'Tushar Patil',
    email: 'tushar.patil@example.com',
    defaultRole: 'Manager',
    roleTitle: 'Sales Manager',
  },
  {
    id: 'emp-amit',
    name: 'Amit Patel',
    email: 'amit.patel@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Marketing Lead',
  },
  {
    id: 'emp-sneha',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@example.com',
    defaultRole: 'Senior Executive',
    roleTitle: 'Senior Executive',
  },
  {
    id: 'emp-vikram',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Pre-Sales Executive',
  },
  {
    id: 'emp-anjali',
    name: 'Anjali Desai',
    email: 'anjali.desai@example.com',
    defaultRole: 'Manager',
    roleTitle: 'Pre-Sales Manager',
  },
  {
    id: 'emp-karthik-m',
    name: 'Karthik Menon',
    email: 'karthik.menon@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Pre-Sales Executive',
  },
  {
    id: 'emp-neha',
    name: 'Neha Gupta',
    email: 'neha.gupta@example.com',
    defaultRole: 'Senior Executive',
    roleTitle: 'Senior Executive',
  },
  {
    id: 'emp-rahul-v',
    name: 'Rahul Verma',
    email: 'rahul.verma@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Pre-Sales Executive',
  },
  {
    id: 'emp-divya',
    name: 'Divya Krishnan',
    email: 'divya.krishnan@example.com',
    defaultRole: 'Manager',
    roleTitle: 'Pre-Sales Manager',
  },
  {
    id: 'emp-smita',
    name: 'Smita Khurana',
    email: 'smita.khurana@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Pre-Sales Executive',
  },
  {
    id: 'emp-alekha',
    name: 'Alekha Raut',
    email: 'alekha.raut@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Pre-Sales Executive',
  },
  {
    id: 'emp-rahul-m',
    name: 'Rahul Mehta',
    email: 'rahul.mehta@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Pre-Sales Executive',
  },
  {
    id: 'emp-arjun',
    name: 'Arjun Nair',
    email: 'arjun.nair@example.com',
    defaultRole: 'Executive',
    roleTitle: 'Sales Executive',
  },
  {
    id: 'emp-meera',
    name: 'Meera Joshi',
    email: 'meera.joshi@example.com',
    defaultRole: 'Senior Executive',
    roleTitle: 'Senior Executive',
  },
];

export function createGeneratedMembers(
  prefix: string,
  count: number,
  projects: string[],
  startIndex = 1
): TeamMember[] {
  const roles: TeamMember['role'][] = [
    'Senior Executive',
    'Executive',
    'Manager',
  ];
  return Array.from({ length: count }, (_, idx) => {
    const num = startIndex + idx;
    const slug = `${prefix}-${num}`;
    return {
      id: `member-${slug}`,
      name: `${prefix.charAt(0).toUpperCase() + prefix.slice(1)} Member ${num}`,
      email: `${slug}@example.com`,
      role: roles[idx % roles.length],
      status: idx === count - 1 && count > 5 ? 'Inactive' : 'Active',
      lastActivity: idx % 2 === 0 ? 'Today, 11:15 AM' : 'Yesterday, 4:00 PM',
      assignedProjects: projects.length > 0 ? [projects[idx % projects.length]] : [],
    };
  });
}
