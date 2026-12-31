import React from "react";
import { User, MedicalScan } from "../types";
import { Activity, AlertCircle, CheckCircle, Clock, RefreshCw, Trash2 } from "lucide-react";
import ChatWidget from "./ChatWidget";
import DoctorDiagnosisEditModal from "./DoctorDiagnosisEditModal";
import DoctorVerificationPanel from "./DoctorVerificationPanel";
import DoctorScansPanel from "./DoctorScansPanel";
import DoctorStatsPanel from "./DoctorStatsPanel";
import { DoctorNotificationBell } from "./DoctorNotificationBell";
import { api } from "../lib/api";
import useDoctorDashboardController from "../hooks/useDoctorDashboardController";

interface DoctorDashboardProps {
  user: User;
}

export default function DoctorDashboard({ user }: DoctorDashboardProps) {
  const {
    unreadCount, showNotificationPanel, setShowNotificationPanel, filteredNotifications, markAsRead,
    markAllAsRead, loadMoreNotifications, hasMoreNotifications, notificationPatientId, setNotificationPatientId,
    stats, scans, setScans, loading, refreshing, error, lastUpdated, filteredScans, visibleScans, verificationRequest, verificationLicense,
    setVerificationLicense, verificationInfo, setVerificationInfo, verificationYears, setVerificationYears,
    verificationDocuments, handleVerificationDocuments, verificationSubmitting, verificationMessage, submitVerification,
    patients, selectedPatientId, setSelectedPatientId, searchInput, setSearchInput, severityFilter, setSeverityFilter,
    specialtyFilter, setSpecialtyFilter, statusFilter, setStatusFilter, fromDate, setFromDate, toDate, setToDate,
    showPatientRecord, setShowPatientRecord, scansHasMore, loadingMoreScans, loadMoreScans, editingScan,
    editDiagnosis, setEditDiagnosis, editConfidence, setEditConfidence, editNormalConfidence, setEditNormalConfidence,
    editReportArabic, setEditReportArabic, editFindings, setEditFindings, editRecommendations, setEditRecommendations,
    editRecommendedSpecialty, setEditRecommendedSpecialty, editSeverity, setEditSeverity, saveLoading, confidenceWarning,
    handleSaveDiagnosis, handleCloseEditModal, handleOpenEditModal, pendingDeleteId, deleteLoading, cancelDeleteScan,
    confirmDeleteScan, requestDeleteScan, toasts, formatLastUpdated, refreshDashboard,
  } = useDoctorDashboardController(user);
  if (loading) {
    return (
      <div className="min-h-[400px] flex flex-col justify-center items-center space-y-4" dir="rtl" role="status" aria-live="polite">
        <Activity className="w-10 h-10 animate-spin text-blue-600" aria-hidden="true" />
        <p className="text-sm text-slate-500 font-sans">جاري تحميل لوحة التحكم الفنية والملفات الطبية...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-right font-sans relative" dir="rtl">

      {/* Toast container */}
      <div
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-sm px-4"
        role="region"
        aria-live="assertive"
        aria-label="إشعارات النظام"
      >
        {toasts.map(t => (
          <div
            key={t.id}
            className={`rounded-2xl px-4 py-3 shadow-lg text-xs font-bold border flex items-center gap-2 animate-fade-in ${
              t.kind === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-rose-50 border-rose-200 text-rose-700"
            }`}
          >
            {t.kind === "success" ? <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" /> : <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      {user.verificationStatus !== "approved" && (
        <DoctorVerificationPanel
          user={user}
          request={verificationRequest}
          license={verificationLicense}
          setLicense={setVerificationLicense}
          professionalInfo={verificationInfo}
          setProfessionalInfo={setVerificationInfo}
          years={verificationYears}
          setYears={setVerificationYears}
          documents={verificationDocuments}
          onDocumentsChange={handleVerificationDocuments}
          submitting={verificationSubmitting}
          message={verificationMessage}
          onSubmit={submitVerification}
        />
      )}

      {user.verificationStatus === "approved" && (
      <>
      {/* Top Welcome Title block - Bento Style Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 relative overflow-visible flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="absolute top-0 left-0 w-2.5 h-full rounded-l-3xl bg-blue-600" aria-hidden="true" />
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1 px-3 bg-blue-50 border border-blue-100 text-blue-600 rounded-full text-xs font-extrabold">لوحة الطبيب</span>
          </div>
          <h2 className="text-xl font-black text-slate-800 mt-2">لوحة تحكم الطبيب المعالج والتحليلات الإحصائية</h2>
          <p className="text-sm text-slate-500 mt-1">مرحباً بك دكتور: <b className="text-slate-800">{user.name}</b> • {user.specialty} • تجد أدناه تحليلات المرضى والإجازات الطبية للأشعة.</p>
        <DoctorNotificationBell
          unreadCount={unreadCount}
          showPanel={showNotificationPanel}
          setShowPanel={setShowNotificationPanel}
          notifications={filteredNotifications()}
          onMarkAsRead={(id) => { void markAsRead(id); }}
          onMarkAllAsRead={() => { void markAllAsRead(); }}
          onLoadMore={() => { void loadMoreNotifications(); }}
          hasMore={hasMoreNotifications}
          onNotificationSelect={async (notification) => {
            setShowNotificationPanel(false);
            if (notification.type === "message" && notification.relatedId) setNotificationPatientId(notification.relatedId);
            if ((notification.relatedEntity === "examination" || notification.type === "assignment" || notification.type === "upload") && notification.relatedId) {
              let scan = scans.find((item) => item.id === notification.relatedId);
              if (!scan) {
                try {
                  const params = new URLSearchParams({ search: notification.relatedId, limit: "1" });
                  const response = await api.get(`/api/scans?${params}`);
                  if (response.ok) {
                    const page = await response.json();
                    scan = (page.items || []).find((item: MedicalScan) => item.id === notification.relatedId);
                  }
                } catch (openError) {
                  console.error("تعذر فتح الفحص المرتبط بالإشعار:", openError);
                }
              }
              if (scan) {
                setScans((current) => [scan!, ...current.filter((item) => item.id !== scan!.id)]);
                handleOpenEditModal(scan);
              }
            }
          }}
        /></div>

        {/* Last updated + manual refresh */}
        <div className="flex flex-col items-center sm:items-end gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-mono" aria-live="polite">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lastUpdated ? `آخر تحديث: ${formatLastUpdated(lastUpdated)}` : "لم يتم التحديث بعد"}
            </span>
          </div>
          <button
            onClick={() => refreshDashboard()}
            disabled={refreshing}
            aria-label="تحديث بيانات لوحة التحكم الآن"
            className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors disabled:opacity-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" />
            <span>{refreshing ? "جاري التحديث..." : "تحديث الآن"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-700 text-sm font-bold" role="alert">
          ⚠️ {error}
        </div>
      )}

      <DoctorStatsPanel stats={stats} />

      <DoctorScansPanel
        patients={patients}
        scans={scans}
        filteredScans={filteredScans}
        visibleScans={visibleScans}
        selectedPatientId={selectedPatientId}
        setSelectedPatientId={setSelectedPatientId}
        showPatientRecord={showPatientRecord}
        setShowPatientRecord={setShowPatientRecord}
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        severityFilter={severityFilter}
        setSeverityFilter={setSeverityFilter}
        specialtyFilter={specialtyFilter}
        setSpecialtyFilter={setSpecialtyFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        fromDate={fromDate}
        setFromDate={setFromDate}
        toDate={toDate}
        setToDate={setToDate}
        scansHasMore={scansHasMore}
        loadingMoreScans={loadingMoreScans}
        loadMoreScans={loadMoreScans}
        onEditScan={handleOpenEditModal}
        onDeleteScan={requestDeleteScan}
      />

      {/* DELETE CONFIRMATION MODAL (replaces window.confirm) */}
      {pendingDeleteId && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50 text-right font-sans"
          dir="rtl"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="bg-white border border-slate-200 w-full max-w-sm rounded-3xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-center text-rose-600">
                <AlertCircle className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h4 id="delete-dialog-title" className="font-extrabold text-slate-800 text-sm">تأكيد حذف السجل الطبي</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف هذا الملف الطبي وسجلاته بصفة نهائية؟ لا يمكن التراجع عن هذا الإجراء.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={cancelDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200/85 border border-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDeleteScan}
                disabled={deleteLoading}
                className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-colors disabled:opacity-60 flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{deleteLoading ? "جاري الحذف..." : "تأكيد الحذف"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {editingScan && (
        <DoctorDiagnosisEditModal
          scan={editingScan}
          diagnosis={editDiagnosis}
          setDiagnosis={setEditDiagnosis}
          confidence={editConfidence}
          setConfidence={setEditConfidence}
          normalConfidence={editNormalConfidence}
          setNormalConfidence={setEditNormalConfidence}
          reportArabic={editReportArabic}
          setReportArabic={setEditReportArabic}
          findings={editFindings}
          setFindings={setEditFindings}
          recommendations={editRecommendations}
          setRecommendations={setEditRecommendations}
          recommendedSpecialty={editRecommendedSpecialty}
          setRecommendedSpecialty={setEditRecommendedSpecialty}
          severity={editSeverity}
          setSeverity={setEditSeverity}
          saveLoading={saveLoading}
          confidenceWarning={confidenceWarning}
          onSubmit={handleSaveDiagnosis}
          onClose={handleCloseEditModal}
        />
      )}

      {/* FLOATING MESSENGER-STYLE CHAT WIDGET */}
      <ChatWidget doctorId={user.id} doctorName={user.name} patients={patients} openPatientId={notificationPatientId} onOpenPatientHandled={() => setNotificationPatientId(null)} />
      </>
      )}

    </div>
  );
}
