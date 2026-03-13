"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Icon from "./Icon";
import ProfileModal from "./ProfileModal";
import { ROLE_LABELS, type MenuItem } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";

interface SidebarProps {
  menuItems: MenuItem[];
}

export default function Sidebar({ menuItems }: SidebarProps) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const [settingsOpen, setSettingsOpen] = useState(
    pathname.startsWith("/settings")
  );
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  if (!user) return null;

  const handleNav = (path: string) => {
    if (path === "/settings") {
      setSettingsOpen((s) => !s);
    } else {
      router.push(path);
      if (path.startsWith("/settings")) setSettingsOpen(true);
    }
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    router.push("/login");
  };

  const isSettingsActive = pathname.startsWith("/settings") || settingsOpen;

  return (
    <>
      <aside className="w-[260px] bg-sidebar-bg text-white flex flex-col shrink-0 border-r border-sidebar-border">
        <div className="p-5 flex items-center gap-3 border-b border-sidebar-border">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center font-bold text-lg shadow-lg shadow-cyan-500/20">
            P
          </div>
          <div>
            <div className="font-bold text-white">PMS</div>
            <div className="text-gray-400 text-xs font-medium">
              Project Management System
            </div>
          </div>
        </div>

        <nav className="p-2.5 flex-1 space-y-0.5">
          {menuItems.map((item) => (
            <div key={item.id}>
              {item.children ? (
                <>
                  <button
                    onClick={() => handleNav("/settings")}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-left transition-default font-medium border-l-2 ${
                      isSettingsActive
                        ? "bg-sidebar-active-bg text-white border-sidebar-active-border"
                        : "text-gray-300 hover:bg-white/5 border-transparent hover:text-white"
                    }`}
                  >
                    <span className="flex items-center justify-center shrink-0 w-5 h-5 text-current">
                      <Icon name={item.icon} className="w-5 h-5" />
                    </span>
                    <span className="flex-1">{item.label}</span>
                    <span
                      className={`shrink-0 transition-transform ${settingsOpen ? "rotate-180" : ""}`}
                    >
                      <Icon name="chevron-down" className="w-4 h-4" />
                    </span>
                  </button>
                  {settingsOpen && (
                    <div className="ml-3 mt-1 pl-3 border-l border-gray-600 space-y-0.5">
                      {item.children.map((child) => (
                        <button
                          key={child.id}
                          onClick={() => handleNav(child.path)}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-sm font-medium transition-default border-l-2 ${
                            pathname === child.path
                              ? "bg-sidebar-active-bg text-white border-sidebar-active-border"
                              : "text-gray-400 border-transparent hover:bg-white/5 hover:text-gray-200"
                          }`}
                        >
                          <span className="flex items-center justify-center shrink-0 w-4 h-4">
                            <Icon name={child.icon} className="w-4 h-4" />
                          </span>
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => handleNav(item.path)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-left transition-default font-medium border-l-2 ${
                    pathname === item.path
                      ? "bg-sidebar-active-bg text-white border-sidebar-active-border"
                      : "text-gray-300 border-transparent hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center justify-center shrink-0 w-5 h-5 text-current">
                    <Icon name={item.icon} className="w-5 h-5" />
                  </span>
                  {item.label}
                </button>
              )}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-sidebar-border relative">
          {userMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setUserMenuOpen(false)}
                aria-hidden
              />
              <div
                className="absolute left-0 right-0 bottom-full mb-1 z-50 rounded-lg overflow-hidden bg-white shadow-xl border border-slate-200/80 min-w-[220px]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileModalOpen(true);
                      setUserMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-slate-700 hover:bg-slate-50 font-medium transition-default text-sm"
                  >
                    <span className="flex items-center justify-center w-5 h-5 shrink-0 text-slate-600">
                      <Icon name="user" className="w-5 h-5" />
                    </span>
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-slate-700 hover:bg-slate-50 font-medium transition-default text-sm"
                  >
                    <span className="flex items-center justify-center w-5 h-5 shrink-0 text-slate-600">
                      <Icon name="log-out" className="w-5 h-5" />
                    </span>
                    Sign out
                  </button>
                </div>
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => setUserMenuOpen(true)}
            className="w-full flex items-center gap-3 min-w-0 mb-3 rounded-lg p-1 -m-1 hover:bg-white/5 transition-default text-left"
          >
            <div className="w-8 h-8 rounded-full bg-sidebar-active-bg flex items-center justify-center text-gray-200 font-medium text-sm shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-white truncate">
                {user.name}
              </div>
              <div className="text-xs text-gray-400 truncate">
                {ROLE_LABELS[user.role]}
              </div>
            </div>
          </button>
        </div>
      </aside>

      <ProfileModal
        open={profileModalOpen}
        user={user}
        onClose={() => setProfileModalOpen(false)}
      />
    </>
  );
}
