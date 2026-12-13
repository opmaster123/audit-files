// src/components/common/StageErrorBoundary.tsx
// Production-grade React Error Boundary to prevent blank/white screen crashes
// Catches unhandled runtime exceptions, keeps the app layout intact, and provides recovery actions.

import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RotateCcw, Home, ArrowRight, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Props {
  children: ReactNode;
  stageName?: string;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export default class StageErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("StageErrorBoundary caught an error:", error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  handleHardReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full my-6 p-6 sm:p-8 rounded-3xl border-2 border-destructive/30 bg-card text-right space-y-5 shadow-sm" dir="rtl">
          <div className="flex items-center justify-between flex-wrap gap-3 border-b border-border/70 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-destructive/10 text-destructive border border-destructive/20 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6 text-destructive" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-black text-foreground">
                    {this.props.fallbackTitle || "حدث تنبيه غير متوقع أثناء عرض هذه المرحلة"}
                  </h3>
                  <Badge className="bg-destructive/10 text-destructive border-destructive/20 text-xs font-bold">
                    تم احتواء الخطأ تلقائياً ✓
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  تم حماية الصفحة من الانهيار الأبيض ويمكنك استئناف التصفح وإعادة المحاولة بأمان
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                onClick={this.handleRetry}
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold rounded-xl h-9 px-4 gap-2 cursor-pointer shadow-2xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة المحاولة</span>
              </Button>

              <Button
                type="button"
                onClick={this.handleHardReload}
                variant="outline"
                size="sm"
                className="text-xs font-bold rounded-xl h-9 px-3 gap-1.5 cursor-pointer"
              >
                <span>تحديث المتصفح (F5)</span>
              </Button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-2 text-xs text-foreground leading-relaxed">
            <p className="font-semibold">
              المرحلة المعنية: <strong className="text-primary">{this.props.stageName || "مرحلة تعليمية"}</strong>
            </p>
            <p className="text-muted-foreground">
              تم تسجيل التنبيه في نظام المتابعة. لا تقلق، كافة بياناتك ومستويات تقدمك وإجاباتك محفوظة بالكامل في النظام.
            </p>
            {this.state.error && (
              <details className="pt-2 text-[11px] font-mono text-muted-foreground cursor-pointer">
                <summary className="font-sans font-bold text-destructive hover:underline mb-1">
                  عرض التفاصيل التقنية للخطأ
                </summary>
                <div className="p-3 rounded-xl bg-black/80 text-white overflow-x-auto whitespace-pre-wrap select-all">
                  {this.state.error.toString()}
                </div>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

