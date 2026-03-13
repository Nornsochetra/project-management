import { MENU_ITEMS, ROLES, type MenuItem } from "./constants";

export function formatDate(dateStr: string | undefined | null): string {
  if (!dateStr) return "\u2014";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getMenuForRole(role: string): MenuItem[] {
  return MENU_ITEMS.filter((m) => m.roles && m.roles.includes(role));
}

interface MenuAccessItem {
  id: string;
  label: string;
  path: string;
  roles: string[];
}

export function getMenuAccessList(): MenuAccessItem[] {
  const list: MenuAccessItem[] = [];
  MENU_ITEMS.forEach((m) => {
    if (m.roles) {
      list.push({ id: m.id, label: m.label, path: m.path, roles: m.roles });
      if (m.children) {
        m.children.forEach((c) =>
          list.push({ id: c.id, label: c.label, path: c.path, roles: m.roles })
        );
      }
    }
  });
  return list;
}

export const TOP_LEVEL_MENU_LIST = MENU_ITEMS.filter((m) => m.roles).map(
  (m) => ({ id: m.id, label: m.label, path: m.path, roles: m.roles })
);

export function getMenuAccessLevel(
  menuRoles: string[] | undefined,
  roleKey: string
): "full" | "viewOnly" | "none" {
  if (!menuRoles || !menuRoles.includes(roleKey)) return "none";
  if (roleKey === "viewer") return "viewOnly";
  return "full";
}

export function canAccessPage(pathname: string, role: string): boolean {
  if (pathname === "/dashboard" || pathname === "/projects") return true;
  if (pathname.startsWith("/settings")) return role === ROLES.ADMIN;
  return false;
}
