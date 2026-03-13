"use client";

import { useState, useMemo, useEffect } from "react";
import {
  DUMMY_USERS,
  ROLE_COLORS,
  USER_ROLE_OPTIONS,
  type DummyUser,
} from "@/lib/constants";

/* ── Modals ── */

function UserFormModal({
  open,
  mode,
  user,
  onClose,
  onSave,
}: {
  open: boolean;
  mode: "add" | "edit";
  user: DummyUser | null;
  onClose: () => void;
  onSave: (data: { name: string; email: string; role: string }) => void;
}) {
  const [form, setForm] = useState({ name: "", email: "", role: "User" });

  useEffect(() => {
    if (open) {
      if (mode === "edit" && user)
        setForm({ name: user.name, email: user.email, role: user.role });
      else setForm({ name: "", email: "", role: "User" });
    }
  }, [open, mode, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    onSave(form);
    onClose();
  };

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[var(--radius-card)] shadow-xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            {mode === "edit" ? "Edit User" : "Add User"}
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
              required
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="email@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Role
            </label>
            <select
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-[var(--radius-input)] border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            >
              {USER_ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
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
              {mode === "edit" ? "Save" : "Add User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DeleteUserModal({
  open,
  user,
  onClose,
  onConfirm,
}: {
  open: boolean;
  user: DummyUser | null;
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
        <h2 className="text-lg font-bold text-gray-800 mb-2">Delete User</h2>
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete <strong>{user?.name}</strong> (
          {user?.email})? This action cannot be undone.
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

function ViewUserModal({
  open,
  user,
  onClose,
}: {
  open: boolean;
  user: DummyUser | null;
  onClose: () => void;
}) {
  if (!open || !user) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[var(--radius-card)] shadow-xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">User Details</h2>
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
              Name
            </label>
            <p className="text-gray-800 font-medium">{user.name || "\u2014"}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Email
            </label>
            <p className="text-gray-800">{user.email || "\u2014"}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Role
            </label>
            <p>
              <span
                className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${ROLE_COLORS[(user.role || "").toLowerCase()] || "bg-slate-100 text-slate-700"}`}
              >
                {user.role || "\u2014"}
              </span>
            </p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Status
            </label>
            <p>
              <span
                className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${user.active !== false ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-600"}`}
              >
                {user.active !== false ? "Active" : "Inactive"}
              </span>
            </p>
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

/* ── Helpers ── */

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

export default function UserManagementPage() {
  const [users, setUsers] = useState<DummyUser[]>(() => [...DUMMY_USERS]);
  const [formModal, setFormModal] = useState<{
    open: boolean;
    mode: "add" | "edit";
    user: DummyUser | null;
  }>({ open: false, mode: "add", user: null });
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    user: DummyUser | null;
  }>({ open: false, user: null });
  const [viewModal, setViewModal] = useState<{
    open: boolean;
    user: DummyUser | null;
  }>({ open: false, user: null });
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sortedUsers = useMemo(() => {
    if (!sortBy) return users;
    return [...users].sort((a, b) => {
      if (sortBy === "active") {
        const va = a.active !== false ? 1 : 0;
        const vb = b.active !== false ? 1 : 0;
        const cmp = va - vb;
        return sortOrder === "asc" ? cmp : -cmp;
      }
      let va: string = String((a as unknown as Record<string, unknown>)[sortBy] ?? "");
      let vb: string = String((b as unknown as Record<string, unknown>)[sortBy] ?? "");
      va = va.toLowerCase();
      vb = vb.toLowerCase();
      const cmp = va < vb ? -1 : va > vb ? 1 : 0;
      return sortOrder === "asc" ? cmp : -cmp;
    });
  }, [users, sortBy, sortOrder]);

  const handleSort = (column: string) => {
    if (sortBy === column) setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const handleSaveUser = (formData: {
    name: string;
    email: string;
    role: string;
  }) => {
    if (formModal.mode === "edit" && formModal.user) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === formModal.user!.id ? { ...u, ...formData } : u
        )
      );
    } else {
      const nextId =
        (users.length ? Math.max(...users.map((u) => u.id)) : 0) + 1;
      setUsers((prev) => [...prev, { id: nextId, ...formData, active: true }]);
    }
    setFormModal({ open: false, mode: "add", user: null });
  };

  const handleDeleteUser = () => {
    if (deleteModal.user)
      setUsers((prev) => prev.filter((u) => u.id !== deleteModal.user!.id));
    setDeleteModal({ open: false, user: null });
  };

  const handleToggleActive = (u: DummyUser) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === u.id ? { ...user, active: !user.active } : user
      )
    );
    setOpenMenuId(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
        <button
          type="button"
          onClick={() => setFormModal({ open: true, mode: "add", user: null })}
          className="px-4 py-2.5 bg-cyan-600 text-white rounded-[var(--radius-btn)] font-semibold hover:bg-cyan-700 shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 transition-default"
        >
          + Add User
        </button>
      </div>

      <div className="bg-white rounded-[var(--radius-card)] shadow-card border border-slate-100 overflow-visible">
        <table className="w-full table-fixed">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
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
                  onClick={() => handleSort("email")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Email{" "}
                  {sortBy === "email" && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm w-28">
                <button
                  type="button"
                  onClick={() => handleSort("role")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Role{" "}
                  {sortBy === "role" && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-left py-3.5 px-5 text-slate-600 font-semibold text-sm w-28">
                <button
                  type="button"
                  onClick={() => handleSort("active")}
                  className="flex items-center gap-1 hover:text-slate-800 transition-default"
                >
                  Status{" "}
                  {sortBy === "active" && (sortOrder === "asc" ? "↑" : "↓")}
                </button>
              </th>
              <th className="text-right py-3.5 px-5 text-slate-600 font-semibold text-sm w-44">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedUsers.map((u) => (
              <tr
                key={u.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-default cursor-pointer"
                onDoubleClick={(e) => {
                  if ((e.target as HTMLElement).closest("[data-action-cell]"))
                    return;
                  setViewModal({ open: true, user: u });
                }}
              >
                <td className="py-3.5 px-5 font-semibold text-slate-800 min-w-0">
                  <span className="truncate block">{u.name}</span>
                </td>
                <td className="py-3.5 px-5 text-slate-600 w-44 truncate">
                  {u.email}
                </td>
                <td className="py-3.5 px-5 w-28">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${ROLE_COLORS[(u.role || "").toLowerCase()] || "bg-slate-100 text-slate-700"}`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="py-3.5 px-5 w-28">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${u.active !== false ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-600"}`}
                  >
                    {u.active !== false ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right w-44" data-action-cell="">
                  <div className="relative inline-block">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId(openMenuId === u.id ? null : u.id)
                      }
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-default"
                      aria-label="Actions"
                    >
                      <DotsIcon />
                    </button>
                    {openMenuId === u.id && (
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
                              setViewModal({ open: true, user: u });
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-default"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleActive(u)}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-default"
                          >
                            {u.active !== false ? "Deactivate" : "Activate"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setFormModal({
                                open: true,
                                mode: "edit",
                                user: u,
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
                              setDeleteModal({ open: true, user: u });
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-default"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserFormModal
        open={formModal.open}
        mode={formModal.mode}
        user={formModal.user}
        onClose={() => setFormModal({ open: false, mode: "add", user: null })}
        onSave={handleSaveUser}
      />
      <DeleteUserModal
        open={deleteModal.open}
        user={deleteModal.user}
        onClose={() => setDeleteModal({ open: false, user: null })}
        onConfirm={handleDeleteUser}
      />
      <ViewUserModal
        open={viewModal.open}
        user={viewModal.user}
        onClose={() => setViewModal({ open: false, user: null })}
      />
    </div>
  );
}
