"use client";

import { useState, useMemo, useEffect } from "react";
import {
  ROLES,
  DUMMY_PROJECTS,
  STATUS_STYLES,
  PROJECT_STATUS_OPTIONS,
  PAGE_SIZE_OPTIONS,
  type Project,
} from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

/* ── Modals ── */

function ProjectFormModal({
  open,
  mode,
  project,
  onClose,
  onSave,
}: {
  open: boolean;
  mode: "add" | "edit";
  project: Project | null;
  onClose: () => void;
  onSave: (data: Omit<Project, "id">) => void;
}) {
  const [form, setForm] = useState({
    code: "",
    name: "",
    description: "",
    status: "Planning",
    owner: "",
    registeredAt: "",
  });

  useEffect(() => {
    if (open) {
      if (mode === "edit" && project)
        setForm({
          code: project.code || "",
          name: project.name,
          description: project.description || "",
          status: project.status,
          owner: project.owner,
          registeredAt: project.registeredAt || "",
        });
      else
        setForm({
          code: "",
          name: "",
          description: "",
          status: "Planning",
          owner: "",
          registeredAt: new Date().toISOString().slice(0, 10),
        });
    }
  }, [open, mode, project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.code.trim()) return;
    onSave(form as Omit<Project, "id">);
    onClose();
  };

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[var(--radius-card)] shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            {mode === "edit" ? "Edit Project" : "Add Project"}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Project code
            </label>
            <input
              type="text"
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
              required
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="e.g. PRJ-2026-001"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Project name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="Project name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Project description
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              rows={3}
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-y min-h-[80px]"
              placeholder="Brief description of the project"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value }))
              }
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            >
              {PROJECT_STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Owner
            </label>
            <input
              type="text"
              value={form.owner}
              onChange={(e) =>
                setForm((f) => ({ ...f, owner: e.target.value }))
              }
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="Owner name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Registration date
            </label>
            <input
              type="date"
              value={form.registeredAt}
              onChange={(e) =>
                setForm((f) => ({ ...f, registeredAt: e.target.value }))
              }
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-[var(--radius-btn)] border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-default"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-[var(--radius-btn)] bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition-default"
            >
              {mode === "edit" ? "Save" : "Add Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteProjectModal({
  open,
  project,
  onClose,
  onConfirm,
}: {
  open: boolean;
  project: Project | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[var(--radius-card)] shadow-xl w-full max-w-sm p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-gray-800 mb-2">Delete Project</h2>
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete <strong>{project?.name}</strong>? This
          action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-[var(--radius-btn)] border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-default"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 py-2.5 rounded-[var(--radius-btn)] bg-red-600 text-white font-semibold hover:bg-red-700 transition-default"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function ChangeStatusModal({
  open,
  project,
  onClose,
  onConfirm,
}: {
  open: boolean;
  project: Project | null;
  onClose: () => void;
  onConfirm: (status: string) => void;
}) {
  if (!open || !project) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[var(--radius-card)] shadow-xl w-full max-w-sm p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-gray-800 mb-2">Change Status</h2>
        <p className="text-gray-600 mb-4">
          Update status for <strong>{project.name}</strong>:
        </p>
        <div className="flex flex-col gap-2 mb-6">
          <button
            type="button"
            onClick={() => {
              onConfirm("Completed");
              onClose();
            }}
            className="w-full py-2.5 rounded-[var(--radius-btn)] bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-default"
          >
            Mark as Completed
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm("Cancel");
              onClose();
            }}
            className="w-full py-2.5 rounded-[var(--radius-btn)] border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-default"
          >
            Mark as Cancel
          </button>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-[var(--radius-btn)] border border-gray-300 text-gray-600 font-medium hover:bg-gray-50 transition-default"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function ViewProjectModal({
  open,
  project,
  onClose,
}: {
  open: boolean;
  project: Project | null;
  onClose: () => void;
}) {
  if (!open || !project) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[var(--radius-card)] shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">Project Details</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-default"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Code
            </label>
            <p className="text-gray-800 font-medium">{project.code || "\u2014"}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Project name
            </label>
            <p className="text-gray-800 font-medium">{project.name || "\u2014"}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Description
            </label>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">
              {project.description || "\u2014"}
            </p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Status
            </label>
            <p>
              <span
                className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${STATUS_STYLES[project.status] || "bg-slate-100 text-slate-700"}`}
              >
                {project.status || "\u2014"}
              </span>
            </p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Owner
            </label>
            <p className="text-gray-800">{project.owner || "\u2014"}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Registration date
            </label>
            <p className="text-gray-800">{formatDate(project.registeredAt)}</p>
          </div>
        </div>
        <div className="p-6 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-[var(--radius-btn)] border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-default"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Three-dot menu icon ── */
function DotsIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="6" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="18" r="1.5" />
    </svg>
  );
}

/* ── Main Page ── */

export default function ProjectManagementPage() {
  const { user } = useAuth();
  const role = user?.role ?? "";
  const isViewer = role === ROLES.VIEWER;
  const [projects, setProjects] = useState<Project[]>(() => [...DUMMY_PROJECTS]);
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [pageSize, setPageSize] = useState(10);
  const [pageNumber, setPageNumber] = useState(1);
  const [formModal, setFormModal] = useState<{
    open: boolean;
    mode: "add" | "edit";
    project: Project | null;
  }>({ open: false, mode: "add", project: null });
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    project: Project | null;
  }>({ open: false, project: null });
  const [changeStatusModal, setChangeStatusModal] = useState<{
    open: boolean;
    project: Project | null;
  }>({ open: false, project: null });
  const [viewModal, setViewModal] = useState<{
    open: boolean;
    project: Project | null;
  }>({ open: false, project: null });
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        (p.code || "").toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.owner.toLowerCase().includes(q);
      const reg = p.registeredAt || "";
      const fromOk = !dateFrom || reg >= dateFrom;
      const toOk = !dateTo || reg <= dateTo;
      const matchStatus = !statusFilter || p.status === statusFilter;
      return matchSearch && fromOk && toOk && matchStatus;
    });
  }, [projects, search, dateFrom, dateTo, statusFilter]);

  const sortedProjects = useMemo(() => {
    if (!sortBy) return filteredProjects;
    const key = sortBy as keyof Project;
    return [...filteredProjects].sort((a, b) => {
      let va: string = (a[key] as string) ?? "";
      let vb: string = (b[key] as string) ?? "";
      if (key === "registeredAt")
        return sortOrder === "asc"
          ? va.localeCompare(vb)
          : vb.localeCompare(va);
      va = va.toLowerCase();
      vb = vb.toLowerCase();
      const cmp = va < vb ? -1 : va > vb ? 1 : 0;
      return sortOrder === "asc" ? cmp : -cmp;
    });
  }, [filteredProjects, sortBy, sortOrder]);

  const totalCount = sortedProjects.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const currentPage = Math.min(Math.max(1, pageNumber), totalPages);
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedProjects.slice(start, start + pageSize);
  }, [sortedProjects, currentPage, pageSize]);

  useEffect(() => {
    setPageNumber(1);
  }, [search, dateFrom, dateTo, statusFilter]);

  const handleSort = (column: string) => {
    if (sortBy === column)
      setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const handleSaveProject = (formData: Omit<Project, "id">) => {
    if (formModal.mode === "edit" && formModal.project) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === formModal.project!.id ? { ...p, ...formData } : p
        )
      );
    } else {
      const nextId =
        (projects.length ? Math.max(...projects.map((p) => p.id)) : 0) + 1;
      setProjects((prev) => [...prev, { id: nextId, ...formData }]);
    }
    setFormModal({ open: false, mode: "add", project: null });
  };

  const handleDeleteProject = () => {
    if (deleteModal.project)
      setProjects((prev) =>
        prev.filter((p) => p.id !== deleteModal.project!.id)
      );
    setDeleteModal({ open: false, project: null });
  };

  const handleChangeStatus = (newStatus: string) => {
    if (changeStatusModal.project)
      setProjects((prev) =>
        prev.map((p) =>
          p.id === changeStatusModal.project!.id
            ? { ...p, status: newStatus }
            : p
        )
      );
    setChangeStatusModal({ open: false, project: null });
  };

  const buildPageNumbers = () => {
    const maxVisible = 7;
    let pages: (number | string)[] = [];
    if (totalPages <= maxVisible) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      const half = Math.floor(maxVisible / 2);
      let start = Math.max(1, currentPage - half);
      let end = Math.min(totalPages, start + maxVisible - 1);
      if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);
      pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);
      if (start > 1) pages = [1, "...", ...pages];
      if (end < totalPages) pages = [...pages, "...", totalPages];
    }
    return pages;
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Project Management
        </h1>
        {isViewer && (
          <span className="px-3 py-1.5 bg-slate-200/80 text-slate-700 rounded-lg text-sm font-semibold">
            View only
          </span>
        )}
        {!isViewer && (
          <button
            type="button"
            onClick={() =>
              setFormModal({ open: true, mode: "add", project: null })
            }
            className="px-4 py-2.5 bg-cyan-600 text-white rounded-[var(--radius-btn)] font-semibold hover:bg-cyan-700 shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 transition-default"
          >
            + Add Project
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-[var(--radius-card)] shadow-card border border-slate-100 p-4 mb-4">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Search
            </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by code, name or owner..."
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 bg-gray-50/50 text-sm placeholder:text-gray-400 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-default"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-default min-w-[140px]"
            >
              <option value="">All</option>
              {PROJECT_STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              From date
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-default"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              To date
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 bg-gray-50/50 text-sm focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-default"
            />
          </div>
        </div>
      </div>

      {/* Active filters */}
      {(search || dateFrom || dateTo || statusFilter) && (
        <div className="flex flex-wrap items-center gap-2 mb-4 px-1">
          <span className="text-sm font-medium text-slate-500">
            Active filters:
          </span>
          {search && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-sm">
              Search: &quot;{search}&quot;
            </span>
          )}
          {statusFilter && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-sm">
              Status: {statusFilter}
            </span>
          )}
          {dateFrom && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-sm">
              From: {dateFrom}
            </span>
          )}
          {dateTo && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-sm">
              To: {dateTo}
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setDateFrom("");
              setDateTo("");
              setStatusFilter("");
            }}
            className="text-sm font-medium text-cyan-600 hover:text-cyan-700 hover:underline transition-default"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-[var(--radius-card)] shadow-card border border-slate-100 overflow-visible">
        <table className="w-full table-fixed">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              <th className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm w-44">
                <button
                  type="button"
                  onClick={() => handleSort("code")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Code{" "}
                  {sortBy === "code" && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm">
                <button
                  type="button"
                  onClick={() => handleSort("name")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Name{" "}
                  {sortBy === "name" && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm w-44">
                <button
                  type="button"
                  onClick={() => handleSort("status")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Status{" "}
                  {sortBy === "status" && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm w-44">
                <button
                  type="button"
                  onClick={() => handleSort("owner")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Owner{" "}
                  {sortBy === "owner" && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm w-44">
                <button
                  type="button"
                  onClick={() => handleSort("registeredAt")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Registration date{" "}
                  {sortBy === "registeredAt" &&
                    (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-right py-3.5 px-5 text-slate-600 font-semibold text-sm w-44">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedProjects.map((p) => (
              <tr
                key={p.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-default cursor-pointer"
                onDoubleClick={(e) => {
                  if ((e.target as HTMLElement).closest("[data-action-cell]"))
                    return;
                  setViewModal({ open: true, project: p });
                }}
              >
                <td className="py-3.5 px-5 text-slate-600 w-44 font-medium whitespace-nowrap">
                  {p.code || "\u2014"}
                </td>
                <td className="py-3.5 px-5 font-semibold text-slate-800 min-w-0">
                  <span className="truncate block">{p.name}</span>
                </td>
                <td className="py-3.5 px-5 w-28">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${STATUS_STYLES[p.status] || "bg-slate-100 text-slate-700"}`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-slate-600 w-44 truncate">
                  {p.owner}
                </td>
                <td className="py-3.5 px-5 text-slate-600 w-32 whitespace-nowrap">
                  {formatDate(p.registeredAt)}
                </td>
                <td className="py-3.5 px-5 text-right w-32" data-action-cell="">
                  <div className="relative inline-block">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId(openMenuId === p.id ? null : p.id)
                      }
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-default"
                      aria-label="Actions"
                    >
                      <DotsIcon />
                    </button>
                    {openMenuId === p.id && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setOpenMenuId(null)}
                          aria-hidden="true"
                        />
                        <div className="absolute right-0 top-full mt-1 z-20 min-w-[160px] py-1 bg-white rounded-lg shadow-lg border border-slate-200">
                          <button
                            type="button"
                            onClick={() => {
                              setViewModal({ open: true, project: p });
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-default"
                          >
                            View
                          </button>
                          {!isViewer &&
                            (p.status === "In Progress" ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setChangeStatusModal({
                                    open: true,
                                    project: p,
                                  });
                                  setOpenMenuId(null);
                                }}
                                className="w-full text-left px-4 py-2 text-sm text-cyan-600 hover:bg-cyan-50 transition-default"
                              >
                                Change status
                              </button>
                            ) : p.status !== "Completed" &&
                              p.status !== "Cancel" ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFormModal({
                                      open: true,
                                      mode: "edit",
                                      project: p,
                                    });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full text-left px-4 py-2 text-sm text-cyan-600 hover:bg-cyan-50 transition-default"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDeleteModal({ open: true, project: p });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-default"
                                >
                                  Delete
                                </button>
                              </>
                            ) : null)}
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-t border-slate-100 bg-slate-50/50 rounded-b-[var(--radius-card)]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-600">Show</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPageNumber(1);
                }}
                className="px-3 py-1.5 rounded-[var(--radius-input)] border border-gray-200 bg-white text-sm font-medium text-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span className="text-sm font-medium text-slate-600">
                per page
              </span>
            </div>
            <span className="text-sm text-slate-500">
              Showing{" "}
              {totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1}–
              {Math.min(currentPage * pageSize, totalCount)} of {totalCount}{" "}
              projects
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              className="px-3 py-1.5 rounded-[var(--radius-btn)] border border-gray-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-default"
            >
              Previous
            </button>
            <div className="flex items-center gap-1">
              {buildPageNumbers().map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-slate-400">
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPageNumber(p as number)}
                    className={`min-w-[32px] px-2.5 py-1.5 rounded-[var(--radius-btn)] text-sm font-medium transition-default ${
                      currentPage === p
                        ? "bg-cyan-600 text-white border border-cyan-600 shadow-sm"
                        : "border border-gray-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                setPageNumber((p) => Math.min(totalPages, p + 1))
              }
              disabled={currentPage >= totalPages}
              className="px-3 py-1.5 rounded-[var(--radius-btn)] border border-gray-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-default"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ProjectFormModal
        open={formModal.open}
        mode={formModal.mode}
        project={formModal.project}
        onClose={() => setFormModal({ open: false, mode: "add", project: null })}
        onSave={handleSaveProject}
      />
      <DeleteProjectModal
        open={deleteModal.open}
        project={deleteModal.project}
        onClose={() => setDeleteModal({ open: false, project: null })}
        onConfirm={handleDeleteProject}
      />
      <ChangeStatusModal
        open={changeStatusModal.open}
        project={changeStatusModal.project}
        onClose={() => setChangeStatusModal({ open: false, project: null })}
        onConfirm={handleChangeStatus}
      />
      <ViewProjectModal
        open={viewModal.open}
        project={viewModal.project}
        onClose={() => setViewModal({ open: false, project: null })}
      />
    </div>
  );
}
