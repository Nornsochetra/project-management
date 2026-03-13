"use client";

import { ROLE_COLORS, type AppUser } from "@/lib/constants";

interface ProfileModalProps {
  open: boolean;
  user: AppUser;
  onClose: () => void;
}

export default function ProfileModal({ open, user, onClose }: ProfileModalProps) {
  if (!open || !user) return null;
  const displayRole =
    user.role && user.role.charAt(0).toUpperCase() + user.role.slice(1);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[var(--radius-card)] shadow-xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">My Profile</h2>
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
                className={`inline-flex px-2.5 py-1 rounded-md text-xs font-semibold ${ROLE_COLORS[user.role] || "bg-slate-100 text-slate-700"}`}
              >
                {displayRole || "\u2014"}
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
