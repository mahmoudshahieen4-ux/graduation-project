import React, { lazy, Suspense } from "react";
import { AlertCircle, FileText, Layers, Users } from "lucide-react";
import { DashboardStats } from "../types";

const DoctorDashboardCharts = lazy(() => import("./DoctorDashboardCharts"));

export default function DoctorStatsPanel({ stats }: { stats: DashboardStats | null }) {
  if (!stats) return null;

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
          <div>
            <span className="text-slate-500 text-xs font-bold">إجمالي الحالات المسجلة</span>
            <strong className="text-3xl font-black font-mono text-slate-800 block mt-1">{stats.totalPatients}</strong>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
            <Users className="w-6 h-6" aria-hidden="true" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
          <div>
            <span className="text-slate-500 text-xs font-bold">إجمالي الفحوصات الطبية</span>
            <strong className="text-3xl font-black font-mono text-teal-600 block mt-1">{stats.totalScans}</strong>
          </div>
          <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100/40">
            <Layers className="w-6 h-6" aria-hidden="true" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
          <div>
            <span className="text-slate-500 text-xs font-bold">الحالات الحرجة والخطرة</span>
            <strong className="text-3xl font-black font-mono text-rose-600 block mt-1 animate-pulse">{stats.criticalCases}</strong>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100/40">
            <AlertCircle className="w-6 h-6" aria-hidden="true" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between transition-transform hover:scale-[1.01]">
          <div>
            <span className="text-slate-500 text-xs font-bold">التقارير الطبية المنتهية</span>
            <strong className="text-3xl font-black font-mono text-violet-600 block mt-1">{stats.completedReports}</strong>
          </div>
          <div className="p-3 bg-violet-50 text-violet-600 rounded-2xl border border-violet-100/40">
            <FileText className="w-6 h-6" aria-hidden="true" />
          </div>
        </div>
      </div>

      <Suspense fallback={<div className="h-60 rounded-3xl bg-slate-50 animate-pulse" aria-label="جارٍ تحميل الرسوم البيانية" />}>
        <DoctorDashboardCharts stats={stats} />
      </Suspense>
    </>
  );
}
