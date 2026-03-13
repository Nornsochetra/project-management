"use client";

import { useMemo } from "react";
import Icon from "./Icon";
import {
  STAT_CARDS,
  DUMMY_PROJECTS,
  STATUS_STYLES,
  ROLE_LABELS,
} from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();
  const role = user?.role ?? "";

  const recentProjects = useMemo(() => {
    return [...DUMMY_PROJECTS]
      .sort((a, b) => (b.registeredAt || "").localeCompare(a.registeredAt || ""))
      .slice(0, 5);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Dashboard</h1>
      <p className="text-slate-600 mb-8">
        Welcome back. You&apos;re signed in as{" "}
        <span className="font-semibold text-slate-800">
          {ROLE_LABELS[role]}
        </span>
        .
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-[var(--radius-card)] shadow-card p-6 transition-default shadow-card-hover border border-slate-100"
          >
            <div
              className={`w-12 h-12 rounded-xl ${s.iconBg} ${s.iconColor} flex items-center justify-center mb-4`}
            >
              <Icon name={s.icon} className="w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-slate-800 tracking-tight">
              {s.value}
            </div>
            <div className="text-slate-500 text-sm font-medium mt-0.5">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="w-full bg-white rounded-[var(--radius-card)] shadow-card border border-slate-100 overflow-hidden">
        <h2 className="text-lg font-bold text-slate-800 px-6 sm:px-8 py-4 border-b border-slate-100">
          Recent projects
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full table-fixed">
            <tbody>
              {recentProjects.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-default"
                >
                  <td className="py-3.5 px-6 sm:px-8 text-slate-600 w-44 font-medium whitespace-nowrap">
                    {p.code || "\u2014"}
                  </td>
                  <td className="py-3.5 px-6 sm:px-8 font-semibold text-slate-800 min-w-0">
                    <span className="truncate block">{p.name}</span>
                  </td>
                  <td className="py-3.5 px-6 sm:px-8 text-slate-600 w-44">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${STATUS_STYLES[p.status] || "bg-slate-100 text-slate-700"}`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 sm:px-8 text-slate-600 w-44 truncate">
                    {p.owner}
                  </td>
                  <td className="py-3.5 px-6 sm:px-8 text-slate-500 w-44 whitespace-nowrap">
                    {formatDate(p.registeredAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
