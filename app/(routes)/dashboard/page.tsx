"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, LayoutDashboard } from "lucide-react";
import HistoryList, { ConsultationHistory } from "./_components/HistoryList";
import DoctorList from "./_components/DoctorList";

export default function DashboardPage() {
  // Empty array — data will be wired up later
  const [history] = useState<ConsultationHistory[]>([]);

  return (
    <div className="flex flex-col gap-10">
      {/* ── Top header row ── */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <LayoutDashboard className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Dashboard</h1>
          </div>
          <p className="text-sm text-gray-500">Welcome back — how can we help you today?</p>
        </div>

        <Link
          href="/consultation"
          className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors duration-150 shadow-sm shadow-blue-200"
        >
          <span className="hidden sm:inline">Consult with Doctor</span>
          <span className="sm:hidden">Consult</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* ── Consultation history ── */}
      <HistoryList history={history} />

      {/* ── Divider ── */}
      <div className="border-t border-gray-100" />

      {/* ── Available doctors ── */}
      <DoctorList />
    </div>
  );
}
