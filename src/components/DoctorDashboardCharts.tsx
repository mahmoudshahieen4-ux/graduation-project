import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { AlertCircle, Brain, TrendingUp } from "lucide-react";
import type { DashboardStats } from "../types";

const COLORS = ["#0ea5e9", "#14b8a6", "#8b5cf6", "#f43f5e", "#f59e0b"];

export default function DoctorDashboardCharts({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
          <TrendingUp className="w-4 h-4 text-blue-500" aria-hidden="true" />
          <span>معدل الفحص اليومي للرئتين والقلب</span>
        </h3>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.weeklyScans} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
              <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={25} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
          <Brain className="w-4 h-4 text-violet-500" aria-hidden="true" />
          <span>نوع الأشعة الطبية المرفوعة</span>
        </h3>
        <div className="h-60 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={stats.scansByType} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {stats.scansByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
              <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
        <h3 className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
          <AlertCircle className="w-4 h-4 text-rose-500" aria-hidden="true" />
          <span>توزيع مستوى خطورة الحالات</span>
        </h3>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={stats.severityDistribution} cx="50%" cy="50%" outerRadius={80} dataKey="value" labelLine={false}>
                {stats.severityDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 11, borderRadius: 12 }} />
              <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 10, color: "#475569" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
