import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Unexpected application error", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-slate-50 p-6" dir="rtl">
          <div role="alert" className="max-w-md rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-lg">
            <h1 className="text-lg font-bold text-slate-900">حدث خطأ غير متوقع</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              تعذر عرض التطبيق حالياً. يرجى تحديث الصفحة والمحاولة مرة أخرى.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white"
            >
              تحديث الصفحة
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
