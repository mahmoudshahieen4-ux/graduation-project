import React, { Dispatch, SetStateAction } from "react";
import { MedicalScan, Severity, User } from "../types";
import { ChevronDown, Edit, Search, Trash2 } from "lucide-react";

interface DoctorScansPanelProps {
  patients: User[];
  scans: MedicalScan[];
  filteredScans: MedicalScan[];
  visibleScans: MedicalScan[];
  selectedPatientId: string;
  setSelectedPatientId: Dispatch<SetStateAction<string>>;
  showPatientRecord: boolean;
  setShowPatientRecord: Dispatch<SetStateAction<boolean>>;
  searchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
  severityFilter: Severity | "ALL";
  setSeverityFilter: Dispatch<SetStateAction<Severity | "ALL">>;
  specialtyFilter: string;
  setSpecialtyFilter: Dispatch<SetStateAction<string>>;
  statusFilter: string;
  setStatusFilter: Dispatch<SetStateAction<string>>;
  fromDate: string;
  setFromDate: Dispatch<SetStateAction<string>>;
  toDate: string;
  setToDate: Dispatch<SetStateAction<string>>;
  scansHasMore: boolean;
  loadingMoreScans: boolean;
  loadMoreScans: () => Promise<void>;
  onEditScan: (scan: MedicalScan) => void;
  onDeleteScan: (scanId: string) => void;
}

function getCurrentDiagnosis(scan: MedicalScan) {
  return scan.latestReview?.result || scan.result;
}

export default function DoctorScansPanel({
  patients,
  scans,
  filteredScans,
  visibleScans,
  selectedPatientId,
  setSelectedPatientId,
  showPatientRecord,
  setShowPatientRecord,
  searchInput,
  setSearchInput,
  severityFilter,
  setSeverityFilter,
  specialtyFilter,
  setSpecialtyFilter,
  statusFilter,
  setStatusFilter,
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  scansHasMore,
  loadingMoreScans,
  loadMoreScans,
  onEditScan,
  onDeleteScan,
}: DoctorScansPanelProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-slate-800 text-sm">السجل الطبي للأشعة والتشخيصات</h3>
          <p className="text-[10px] text-slate-400 mt-1">اختر مريضاً لعرض كل فحوصاته السابقة والحالية.</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 w-full md:w-auto">
          <select
            value={selectedPatientId}
            onChange={(event) => setSelectedPatientId(event.target.value)}
            aria-label="اختيار المريض لعرض السجل"
            className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">كل المرضى</option>
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>{patient.name}</option>
            ))}
          </select>
          <div className="flex items-center gap-2 w-full md:w-auto">
            {selectedPatientId && (
              <button
                onClick={() => setShowPatientRecord((previous) => !previous)}
                className={`flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 transition-colors cursor-pointer ${showPatientRecord ? "bg-emerald-50 text-emerald-600 border-emerald-200" : ""}`}
                aria-label={showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden={showPatientRecord ? "true" : "false"}>
                  {showPatientRecord ? (
                    <path d="M8 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zm7.5-1.5c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5h-5zM12 3V1h2v2h2v14h-2v1h-2v2H12V3h2V3H12v2zm0 0z" />
                  ) : (
                    <path d="M6 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V2a2 2 0 00-2-2H6z" />
                  )}
                </svg>
                <span>{showPatientRecord ? "إخفاء سجل المريض" : "عرض سجل المريض"}</span>
              </button>
            )}
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 right-3" aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="بحث باسم المريض أو نوع الأشعة أو التشخيص..."
              aria-label="بحث في سجلات الفحوصات"
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 pr-9 pl-3 text-xs text-slate-700 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <select
            value={severityFilter}
            onChange={(event) => setSeverityFilter(event.target.value as Severity | "ALL")}
            aria-label="فلترة حسب مستوى الخطورة"
            className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="ALL">كل المستويات</option>
            <option value={Severity.CRITICAL}>حرِج</option>
            <option value={Severity.MODERATE}>متوسط</option>
            <option value={Severity.MILD}>خفيف</option>
            <option value={Severity.NORMAL}>سليم</option>
          </select>
          <input value={specialtyFilter} onChange={(event) => setSpecialtyFilter(event.target.value)} placeholder="التخصص" aria-label="تصفية حسب التخصص" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 w-full sm:w-28" />
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="تصفية حسب حالة الفحص" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700">
            <option value="">كل الحالات</option>
            <option value="pending">بانتظار المراجعة</option>
            <option value="completed">مكتمل</option>
            <option value="approved">معتمد</option>
            <option value="rejected">مرفوض</option>
          </select>
          <input type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} aria-label="من تاريخ" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs text-slate-700" />
          <input type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} aria-label="إلى تاريخ" className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-2 text-xs text-slate-700" />
        </div>
      </div>

      {filteredScans.length === 0 ? (
        <p className="text-slate-400 font-medium text-xs text-center py-8">
          {scans.length === 0 ? "لا توجد سجلات أشعة متوفرة للفحص حالياً." : "لا توجد نتائج مطابقة لبحثك."}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="جدول سجلات الفحوصات الطبية">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100">
                <tr>
                  <th scope="col" className="p-4 rounded-r-2xl">اسم المريض</th>
                  <th scope="col" className="p-4">النوع</th>
                  <th scope="col" className="p-4">الأشعة</th>
                  <th scope="col" className="p-4">التشخيص الحالي</th>
                  <th scope="col" className="p-4">الخطورة</th>
                  <th scope="col" className="p-4">تاريخ الفحص</th>
                  <th scope="col" className="p-4 rounded-l-2xl text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleScans.map((scan) => {
                  const diagnosis = getCurrentDiagnosis(scan);
                  return (
                    <tr key={scan.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-extrabold text-slate-800">{scan.patientName}</td>
                      <td className="p-4 text-slate-500">
                        {scan.patientAge ? `${scan.patientAge} عاماً` : "العمر غير محدد"} / {scan.patientGender || "غير محدد"}
                      </td>
                      <td className="min-w-[96px] p-4 whitespace-nowrap">
                        <span className="inline-flex max-w-full items-center rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold leading-4 text-slate-700 whitespace-nowrap">
                          {scan.scanType}
                        </span>
                      </td>
                      <td className="p-4 text-slate-700 font-medium max-w-[200px] truncate animate-fade-in" title={diagnosis?.diagnosis}>
                        {diagnosis?.diagnosis || "برجاء صياغة التشخيص"}
                      </td>
                      <td className="p-4">
                        <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold ${
                          diagnosis?.severity === Severity.CRITICAL
                            ? "bg-rose-50 text-rose-600 border border-rose-100 animate-pulse"
                            : diagnosis?.severity === Severity.MODERATE
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : diagnosis?.severity === Severity.MILD
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        }`}>
                          {diagnosis?.severity === Severity.CRITICAL ? "حرِج (Critical)" : diagnosis?.severity === Severity.MODERATE ? "متوسط" : diagnosis?.severity === Severity.MILD ? "خفيف" : "سليم (Normal)"}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400 font-mono">
                        {new Date(scan.uploadedAt).toLocaleString("ar-EG", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </td>
                      <td className="p-4 text-center flex items-center justify-center gap-2">
                        <button
                          onClick={() => onEditScan(scan)}
                          className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`مراجعة وتعديل تقرير المريض ${scan.patientName}`}
                          title="مراجعة وتعديل التقرير"
                        >
                          <Edit className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          onClick={() => onDeleteScan(scan.id)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/40 rounded-xl cursor-pointer transition-all hover:scale-105"
                          aria-label={`حذف السجل الطبي للمريض ${scan.patientName}`}
                          title="حذف السجل الطبي"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {scansHasMore && (
            <div className="flex justify-center pt-2">
              <button
                onClick={() => void loadMoreScans()}
                disabled={loadingMoreScans}
                className="flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl px-4 py-2 transition-colors cursor-pointer disabled:opacity-50"
              >
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{loadingMoreScans ? "جارٍ التحميل..." : "عرض المزيد من الفحوصات"}</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
