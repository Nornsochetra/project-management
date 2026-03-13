"use client";

import { useRouter } from "next/navigation";
import Icon from "./Icon";

export default function AccessDenied() {
  const router = useRouter();

  return (
    <div className="bg-white rounded-[var(--radius-card)] shadow-card p-12 sm:p-16 text-center max-w-md mx-auto">
      <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-6 text-red-500">
        <Icon name="ban" className="w-12 h-12" />
      </div>
      <h2 className="text-xl font-bold text-slate-800 mb-2">Access Denied</h2>
      <p className="text-slate-600 mb-8 leading-relaxed">
        You do not have permission to access this page.
      </p>
      <button
        onClick={() => router.push("/dashboard")}
        className="px-5 py-2.5 bg-cyan-600 text-white font-semibold rounded-[var(--radius-btn)] hover:bg-cyan-700 shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 transition-default focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
      >
        Go back
      </button>
    </div>
  );
}
