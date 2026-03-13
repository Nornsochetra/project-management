"use client";

import Icon from "./Icon";
import { PERMISSIONS_MATRIX } from "@/lib/constants";
import { TOP_LEVEL_MENU_LIST, getMenuAccessLevel } from "@/lib/utils";

const roleToKey: Record<string, string> = {
  Admin: "admin",
  User: "user",
  Viewer: "viewer",
};

export default function RolesPermissionsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">
        Roles &amp; Permissions
      </h1>

      <section>
        <h2 className="text-lg font-semibold text-slate-700 mb-3">
          Menu access by role
        </h2>
        <div className="bg-white rounded-[var(--radius-card)] shadow-card overflow-hidden border border-slate-100">
          <table
            className="w-full"
            role="grid"
            aria-label="Menu access by role"
          >
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200">
                <th
                  scope="col"
                  className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm"
                >
                  Menu
                </th>
                {PERMISSIONS_MATRIX.map((row, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="text-center py-3.5 px-5 text-slate-600 font-semibold text-sm"
                  >
                    {row.role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOP_LEVEL_MENU_LIST.map((m) => (
                <tr
                  key={m.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-default"
                >
                  <th
                    scope="row"
                    className="py-3.5 px-5 font-medium text-slate-800 text-left"
                  >
                    {m.label}
                  </th>
                  {PERMISSIONS_MATRIX.map((row, i) => {
                    const key = roleToKey[row.role];
                    const level = getMenuAccessLevel(m.roles, key);
                    const ariaLabel =
                      level === "full"
                        ? "Full access"
                        : level === "viewOnly"
                          ? "View only"
                          : "Cannot see";
                    return (
                      <td
                        key={i}
                        className="py-3.5 px-5 text-center"
                        aria-label={`${row.role}: ${m.label} — ${ariaLabel}`}
                      >
                        {level === "full" && (
                          <span
                            className="inline-flex w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-sm font-bold"
                            title="Full Access"
                          >
                            ✓
                          </span>
                        )}
                        {level === "viewOnly" && (
                          <span
                            className="inline-flex w-7 h-7 rounded-full bg-blue-100 text-blue-700 items-center justify-center"
                            title="View Only"
                          >
                            <Icon name="eye" className="w-4 h-4" />
                          </span>
                        )}
                        {level === "none" && (
                          <span
                            className="text-slate-300 text-lg font-light"
                            title="Cannot See"
                            aria-hidden="true"
                          >
                            —
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-200 flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <span className="font-semibold text-slate-700">Legend:</span>
            <span className="flex items-center gap-2">
              <span className="inline-flex w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 items-center justify-center text-sm font-bold">
                ✓
              </span>{" "}
              Full Access
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-flex w-6 h-6 rounded-full bg-blue-100 text-blue-700 items-center justify-center">
                <Icon name="eye" className="w-3.5 h-3.5" />
              </span>{" "}
              View Only
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-flex w-6 h-6 items-center justify-center text-slate-400 text-lg">
                —
              </span>{" "}
              Cannot See
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
