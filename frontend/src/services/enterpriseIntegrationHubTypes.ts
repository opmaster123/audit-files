// src/services/enterpriseIntegrationHubTypes.ts
// Enterprise Integration Hub - Types & Contracts for 10 Enterprise Integration Categories

export type IntegrationCategoryKey =
  | "ERP"              // 1. أنظمة ERP
  | "ACCOUNTING"       // 2. الأنظمة المحاسبية
  | "HR"               // 3. أنظمة الموارد البشرية
  | "DMS"              // 4. أنظمة إدارة المستندات
  | "GRC"              // 5. أنظمة إدارة المخاطر والالتزام
  | "BI"               // 6. منصات ذكاء الأعمال
  | "EMAIL_CALENDAR"   // 7. خدمات البريد والتقويم المؤسسية
  | "SSO_IAM"          // 8. أنظمة تسجيل الدخول الموحد
  | "DATA_ANALYTICS"   // 9. أدوات تحليل البيانات
  | "DATA_WAREHOUSE";  // 10. مستودعات البيانات المؤسسية

export type IntegrationStatus =
  | "ACTIVE_CONNECTED"        // مفعّل ومتصل فعلياً
  | "INACTIVE_NOT_CONFIGURED"  // غير مفعّل
  | "PENDING_APPROVAL"        // معلق بانتظار الاعتماد
  | "AUTH_FAILED_ERROR"       // خطأ في المصادقة / فشل الاتصال
  | "SYNC_DEGRADED";          // اتصال متدهور / بطء استجابة

export type AuthProtocol =
  | "OAuth 2.0 (mTLS / PKCE)"
  | "API Key & HMAC-SHA256"
  | "SAML 2.0 / OIDC Mutual Trust"
  | "Client Credentials / JWT"
  | "Direct JDBC / TLS Connection"
  | "Service Principal / Azure AD";

export type SyncFrequency =
  | "لحظي (Real-time Webhook)"
  | "كل 15 دقيقة (Near Real-time)"
  | "ساعي (Hourly Batch)"
  | "يومي (Nightly ETL / ELT)"
  | "يدوي فقط (On-Demand)";

export interface GranularPermissionScope {
  id: string;
  scopeCode: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  accessLevel: "READ_ONLY" | "READ_WRITE" | "ADMIN_TELEMETRY";
  isSensitive: boolean;
  isGranted: boolean;
}

export interface IntegrationConnector {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  category: IntegrationCategoryKey;
  vendor: string;
  logoIcon: string;
  descriptionAr: string;
  descriptionEn: string;
  status: IntegrationStatus;
  authProtocol: AuthProtocol;
  endpointUrl: string;
  apiDocsUrl?: string;
  supportedDataEntities: string[];
  syncFrequency: SyncFrequency;
  latencyMs: number;
  lastSyncTimestamp: string;
  recordsSyncedCount: number;
  activeErrorsCount: number;
  
  // Security & Authorization Bounds
  approvedBy?: string;
  approvedDate?: string;
  approvalReference?: string;
  assignedAuditorRole: string;
  credentialExpiryDate?: string;
  tlsVersion: string;
  isEncryptedAtRest: boolean;
  scopes: GranularPermissionScope[];
  
  // Connection Config State
  hasConfiguredCredentials: boolean;
  lastHandshakeStatus?: "SUCCESS" | "FAILED" | "UNTESTED";
  lastHandshakeMessage?: string;
  lastHandshakeDate?: string;
}

export interface ConnectionHeartbeatLog {
  id: string;
  connectorId: string;
  connectorNameAr: string;
  category: IntegrationCategoryKey;
  timestamp: string;
  eventType: "PING_HANDSHAKE" | "TOKEN_REFRESH" | "MTLS_VERIFY" | "WEBHOOK_EVENT" | "SCHEMA_POLL";
  endpoint: string;
  httpMethod: "GET" | "POST" | "HEAD" | "OPTIONS";
  httpStatus: number;
  latencyMs: number;
  status: "SUCCESS" | "FAILED" | "TIMEOUT";
  clientIpMasked: string;
  sha256PayloadHash: string;
  detailsAr: string;
}

export interface OperationSyncLog {
  id: string;
  connectorId: string;
  connectorNameAr: string;
  category: IntegrationCategoryKey;
  timestamp: string;
  operationType: "FULL_SYNC" | "INCREMENTAL_EXTRACT" | "ANOMALY_QUERY" | "AUDIT_SAMPLE_EXTRACT" | "METADATA_INGEST";
  entityName: string;
  recordsProcessed: number;
  recordsFlaggedAnomaly: number;
  payloadSizeBytes: number;
  durationMs: number;
  status: "COMPLETED" | "PARTIAL" | "FAILED";
  sha256BatchChecksum: string;
  initiatedBy: string; // e.g. "نظام الجدولة الآلي" or "المراجع: سارة الدوسري"
  summaryAr: string;
}

export interface IntegrationErrorLog {
  id: string;
  connectorId: string;
  connectorNameAr: string;
  category: IntegrationCategoryKey;
  timestamp: string;
  errorCode: string;
  errorCategory: "AUTHENTICATION" | "NETWORK_TIMEOUT" | "RATE_LIMIT" | "SCHEMA_VALIDATION" | "RBAC_FORBIDDEN";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  endpoint: string;
  rawServerMessage: string;
  rootCauseAnalysisAr: string;
  recommendedRemediationAr: string;
  isResolved: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface DiagnosticTestStep {
  stepNumber: number;
  titleAr: string;
  titleEn: string;
  status: "PENDING" | "RUNNING" | "PASSED" | "FAILED";
  latencyMs?: number;
  detailsAr?: string;
}

export interface DiagnosticHandshakeResult {
  connectorId: string;
  timestamp: string;
  isSuccessful: boolean;
  overallLatencyMs: number;
  steps: DiagnosticTestStep[];
  technicalSummaryAr: string;
  securityVerdict: "AUTHORIZED_SECURE" | "ACCESS_DENIED" | "INVALID_CREDENTIALS" | "ENDPOINT_UNREACHABLE";
}

export interface IntegrationCategoryMeta {
  key: IntegrationCategoryKey;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  iconName: string;
  expectedAuditValueAr: string;
}
