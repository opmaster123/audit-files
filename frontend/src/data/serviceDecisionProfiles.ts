// frontend/src/data/serviceDecisionProfiles.ts
// سجل موحّد لجميع ملفات عرض الخدمة والتسعير واتخاذ القرار (16 خدمة استشارية)

import { SERVICE_DECISION_BATCH_1 } from "./serviceDecisionBatch1";
import { SERVICE_DECISION_BATCH_2 } from "./serviceDecisionBatch2";
import { SERVICE_DECISION_BATCH_3 } from "./serviceDecisionBatch3";
import { SERVICE_DECISION_BATCH_4 } from "./serviceDecisionBatch4";
import type { ServiceDecisionProfile } from "./serviceDecisionTypes";

export type { ServiceDecisionProfile } from "./serviceDecisionTypes";

export const SERVICE_DECISION_PROFILES: Record<string, ServiceDecisionProfile> = {
  ...SERVICE_DECISION_BATCH_1,
  ...SERVICE_DECISION_BATCH_2,
  ...SERVICE_DECISION_BATCH_3,
  ...SERVICE_DECISION_BATCH_4
};

export function getServiceDecisionProfile(serviceId: string): ServiceDecisionProfile {
  return (
    SERVICE_DECISION_PROFILES[serviceId] ||
    SERVICE_DECISION_BATCH_1["srv-01-gov-enterprise"]
  );
}
