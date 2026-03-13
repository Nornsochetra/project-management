"use client";

import { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import AccessDenied from "@/components/AccessDenied";
import { useAuth } from "@/context/AuthContext";
import { getMenuForRole, canAccessPage } from "@/lib/utils";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const menuItems = useMemo(
    () => (user ? getMenuForRole(user.role) : []),
    [user]
  );

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !user) return null;

  const hasAccess = canAccessPage(pathname, user.role);

  return (
    <div className="flex min-h-screen">
      <Sidebar menuItems={menuItems} />
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-6 sm:p-8 bg-gray-50 overflow-auto">
          {hasAccess ? children : <AccessDenied />}
        </main>
      </div>
    </div>
  );
}
