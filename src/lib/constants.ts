export const ROLES = { ADMIN: "admin", USER: "user", VIEWER: "viewer" } as const;
export type RoleKey = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_LABELS: Record<string, string> = {
  admin: "Admin",
  user: "User",
  viewer: "Viewer",
};

export const ROLE_COLORS: Record<string, string> = {
  admin: "bg-purple-100 text-purple-800",
  user: "bg-blue-100 text-blue-800",
  viewer: "bg-slate-200 text-slate-700",
};

export const ROLE_ICON_NAMES: Record<string, string> = {
  admin: "crown",
  user: "user",
  viewer: "eye",
};

export const TEST_ACCOUNTS = [
  {
    role: ROLES.ADMIN,
    email: "admin@pms.com",
    password: "admin123",
    name: "John Doe",
    desc: "Full menu access",
  },
  {
    role: ROLES.USER,
    email: "user@pms.com",
    password: "user123",
    name: "John Doe",
    desc: "Project management",
  },
  {
    role: ROLES.VIEWER,
    email: "viewer@pms.com",
    password: "viewer123",
    name: "John Doe",
    desc: "View only",
  },
];

export interface Project {
  id: number;
  code: string;
  name: string;
  status: string;
  owner: string;
  registeredAt: string;
  description: string;
}

export const DUMMY_PROJECTS: Project[] = [
  {
    id: 1,
    code: "PRJ-2026-001",
    name: "Website Redesign",
    status: "In Progress",
    owner: "John Smith",
    registeredAt: "2025-01-15",
    description:
      "Full redesign of the company website with modern UI and improved performance.",
  },
  {
    id: 2,
    code: "PRJ-2026-002",
    name: "Mobile App Development",
    status: "Planning",
    owner: "Jane Doe",
    registeredAt: "2025-02-20",
    description: "Native mobile application for iOS and Android.",
  },
  {
    id: 3,
    code: "PRJ-2026-003",
    name: "API Migration",
    status: "Completed",
    owner: "Bob Wilson",
    registeredAt: "2024-11-08",
    description: "Migrate legacy API to new RESTful architecture.",
  },
  {
    id: 4,
    code: "PRJ-2026-004",
    name: "Security Enhancement",
    status: "In Progress",
    owner: "Alice Brown",
    registeredAt: "2025-03-01",
    description:
      "Security audit and implementation of additional safeguards.",
  },
  {
    id: 5,
    code: "PRJ-2026-005",
    name: "Cloud Infrastructure Upgrade",
    status: "In Progress",
    owner: "Mike Chen",
    registeredAt: "2025-02-10",
    description:
      "Migrate on-premise servers to AWS and implement auto-scaling.",
  },
  {
    id: 6,
    code: "PRJ-2026-006",
    name: "Customer Portal",
    status: "Planning",
    owner: "Sarah Lee",
    registeredAt: "2025-03-05",
    description:
      "Self-service portal for customers to manage accounts and view invoices.",
  },
  {
    id: 7,
    code: "PRJ-2026-007",
    name: "Data Analytics Dashboard",
    status: "Completed",
    owner: "David Kim",
    registeredAt: "2024-12-01",
    description:
      "Real-time analytics dashboard with KPIs and custom reports.",
  },
  {
    id: 8,
    code: "PRJ-2026-008",
    name: "Payment Gateway Integration",
    status: "In Progress",
    owner: "Emily Davis",
    registeredAt: "2025-01-28",
    description:
      "Integrate Stripe and PayPal for multi-currency payments.",
  },
  {
    id: 9,
    code: "PRJ-2026-009",
    name: "HR Management System",
    status: "Planning",
    owner: "James Wilson",
    registeredAt: "2025-03-12",
    description: "Leave, attendance, and performance review modules.",
  },
  {
    id: 10,
    code: "PRJ-2026-010",
    name: "Inventory Tracking",
    status: "Cancel",
    owner: "Lisa Martinez",
    registeredAt: "2024-10-15",
    description: "RFID-based inventory tracking (project cancelled).",
  },
  {
    id: 11,
    code: "PRJ-2026-011",
    name: "Email Campaign Platform",
    status: "In Progress",
    owner: "Tom Anderson",
    registeredAt: "2025-02-18",
    description:
      "Marketing automation and email campaign management.",
  },
  {
    id: 12,
    code: "PRJ-2026-012",
    name: "Document Management",
    status: "Planning",
    owner: "Rachel Green",
    registeredAt: "2025-03-08",
    description:
      "Centralized document storage with version control and search.",
  },
  {
    id: 13,
    code: "PRJ-2026-013",
    name: "Support Ticket System",
    status: "Completed",
    owner: "Chris Taylor",
    registeredAt: "2024-11-22",
    description:
      "Helpdesk ticketing with SLA tracking and knowledge base.",
  },
  {
    id: 14,
    code: "PRJ-2026-014",
    name: "IoT Sensor Network",
    status: "In Progress",
    owner: "Alex Johnson",
    registeredAt: "2025-01-05",
    description:
      "Deploy and monitor IoT sensors across warehouse facilities.",
  },
];

export interface DummyUser {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
}

export const DUMMY_USERS: DummyUser[] = [
  { id: 1, name: "Admin User", email: "admin@pms.com", role: "Admin", active: true },
  { id: 2, name: "Regular User", email: "user@pms.com", role: "User", active: true },
  { id: 3, name: "View Only", email: "viewer@pms.com", role: "Viewer", active: false },
];

export const USER_ROLE_OPTIONS = ["Admin", "User", "Viewer"];
export const PROJECT_STATUS_OPTIONS = ["Planning", "In Progress", "Completed", "Cancel"];
export const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

export const PERMISSIONS_MATRIX = [
  { role: "Admin", view: true, edit: true, delete: true, create: true, manageUsers: true },
  { role: "User", view: true, edit: true, delete: true, create: true, manageUsers: false },
  { role: "Viewer", view: true, edit: false, delete: false, create: false, manageUsers: false },
];

export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  roles: string[];
  children?: { id: string; label: string; icon: string; path: string }[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "dashboard",
    path: "/dashboard",
    roles: [ROLES.ADMIN, ROLES.USER, ROLES.VIEWER],
  },
  {
    id: "projects",
    label: "Project Management",
    icon: "folder",
    path: "/projects",
    roles: [ROLES.ADMIN, ROLES.USER, ROLES.VIEWER],
  },
  {
    id: "settings",
    label: "Settings",
    icon: "settings",
    path: "/settings",
    roles: [ROLES.ADMIN],
    children: [
      { id: "user-management", label: "User Management", icon: "users", path: "/settings/user-management" },
      { id: "roles-permissions", label: "Roles & Permissions", icon: "lock", path: "/settings/roles-permissions" },
    ],
  },
];

export const STAT_CARDS = [
  { label: "Total Projects", value: "14", icon: "folder-stats", iconBg: "bg-cyan-100", iconColor: "text-cyan-600" },
  { label: "Projects In Progress", value: "6", icon: "sync", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
  { label: "Completed Projects", value: "3", icon: "check", iconBg: "bg-emerald-100", iconColor: "text-emerald-600" },
  { label: "Total Users", value: "3", icon: "users", iconBg: "bg-amber-100", iconColor: "text-amber-600" },
];

export const STATUS_STYLES: Record<string, string> = {
  "In Progress": "bg-blue-100 text-blue-800",
  Planning: "bg-amber-100 text-amber-800",
  Completed: "bg-emerald-100 text-emerald-800",
  Cancel: "bg-gray-100 text-gray-700",
};

export interface AppUser {
  name: string;
  email: string;
  role: string;
}
