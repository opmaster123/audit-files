import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import { UserProgressProvider } from "./contexts/UserProgressContext";
import { AuditUniverseProvider } from "./contexts/AuditUniverseContext";
import GlobalScrollNavigator from "./components/common/GlobalScrollNavigator";

import React, { Suspense, lazy } from "react";
import InternalAuditMapPage from "./pages/InternalAuditMapPage";

const CertificateVerifyPage = lazy(() => import("./pages/CertificateVerifyPage"));
const LegalDocumentPage = lazy(() => import("./pages/LegalDocumentPage"));
const PublicProposalViewPage = lazy(() => import("./pages/PublicProposalViewPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <UserProgressProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AuditUniverseProvider>
              <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-background text-foreground font-sans">
                <BrowserRouter basename={import.meta.env.BASE_URL}>
                  <Routes>
                    {/* Primary Routes */}
                    <Route path="/" element={<InternalAuditMapPage />} />
                    <Route path="/map" element={<InternalAuditMapPage />} />

                    {/* Clean SEO & Direct Routes */}
                    <Route path="/services" element={<InternalAuditMapPage defaultSection="services" />} />
                    <Route path="/services/problems" element={<InternalAuditMapPage defaultSection="services" defaultTrack="problem_solver" />} />
                    <Route path="/services/intake" element={<InternalAuditMapPage defaultSection="services" defaultTrack="intake" />} />
                    <Route path="/services/it" element={<InternalAuditMapPage defaultSection="services" defaultTrack="it" />} />
                    <Route path="/services/savings" element={<InternalAuditMapPage defaultSection="services" defaultTrack="savings" />} />
                    <Route path="/services/packages" element={<InternalAuditMapPage defaultSection="services" defaultTrack="packages" />} />
                    <Route path="/journey" element={<InternalAuditMapPage defaultSection="journey" />} />
                    <Route path="/interviews" element={<InternalAuditMapPage defaultSection="interviews" />} />
                    <Route path="/admin" element={<InternalAuditMapPage defaultSection="services" defaultTrack="proposal" />} />

                    {/* Auth Pages (Sign In / Register in one page) */}
                    <Route
                      path="/auth"
                      element={
                        <Suspense fallback={null}>
                          <AuthPage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/login"
                      element={
                        <Suspense fallback={null}>
                          <AuthPage defaultMode="login" />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/register"
                      element={
                        <Suspense fallback={null}>
                          <AuthPage defaultMode="register" />
                        </Suspense>
                      }
                    />

                    {/* Legal & PDPL Compliance Pages */}
                    <Route
                      path="/privacy"
                      element={
                        <Suspense fallback={null}>
                          <LegalDocumentPage mode="privacy" />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/terms"
                      element={
                        <Suspense fallback={null}>
                          <LegalDocumentPage mode="terms" />
                        </Suspense>
                      }
                    />

                    {/* Public Proposal Approval Link */}
                    <Route
                      path="/proposal/:token"
                      element={
                        <Suspense fallback={null}>
                          <PublicProposalViewPage />
                        </Suspense>
                      }
                    />

                    {/* Certificate Verification Portal (always mounted) */}
                    <Route
                      path="/verify"
                      element={
                        <Suspense fallback={null}>
                          <CertificateVerifyPage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="/verify/:serialCode"
                      element={
                        <Suspense fallback={null}>
                          <CertificateVerifyPage />
                        </Suspense>
                      }
                    />

                    {/* Stage-Mapped Navigation: Maps specific audit tasks to their dedicated Stage in the Journey */}
                    <Route path="/audit-charter" element={<Navigate to="/map?section=journey&level=3&sub=axes" replace />} />
                    <Route path="/board-meetings" element={<Navigate to="/map?section=journey&level=3&sub=axes" replace />} />
                    <Route path="/coso" element={<Navigate to="/map?section=journey&level=4&sub=axes" replace />} />
                    <Route path="/control-center" element={<Navigate to="/map?section=journey&level=5&sub=axes" replace />} />
                    <Route path="/risks" element={<Navigate to="/map?section=journey&level=6&sub=axes" replace />} />
                    <Route path="/audit-universe" element={<Navigate to="/map?section=journey&level=6&sub=axes" replace />} />
                    <Route path="/audit-plan" element={<Navigate to="/map?section=journey&level=6&sub=axes" replace />} />
                    <Route path="/audit-programs" element={<Navigate to="/map?section=journey&level=7&sub=axes" replace />} />
                    <Route path="/workpapers" element={<Navigate to="/map?section=journey&level=7&sub=axes" replace />} />
                    <Route path="/evidence" element={<Navigate to="/map?section=journey&level=8&sub=axes" replace />} />
                    <Route path="/findings" element={<Navigate to="/map?section=journey&level=10&sub=axes" replace />} />
                    <Route path="/reports" element={<Navigate to="/map?section=journey&level=11&sub=axes" replace />} />
                    <Route path="/report-builder" element={<Navigate to="/map?section=journey&level=11&sub=axes" replace />} />
                    <Route path="/quality-dashboard" element={<Navigate to="/map?section=journey&level=13&sub=axes" replace />} />
                    <Route path="/audit-workflow" element={<Navigate to="/map?section=journey&level=14&sub=axes" replace />} />
                    <Route path="/notifications" element={<Navigate to="/map?section=journey" replace />} />

                    {/* Global Fallback */}
                    <Route path="*" element={<Navigate to="/map" replace />} />
                  </Routes>
                  <GlobalScrollNavigator />
                </BrowserRouter>
              </div>
            </AuditUniverseProvider>
          </TooltipProvider>
        </LanguageProvider>
      </UserProgressProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
