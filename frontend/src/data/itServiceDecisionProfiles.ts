// frontend/src/data/itServiceDecisionProfiles.ts
// سجل موحّد لجميع ملفات عرض الوحدات والتسعير واتخاذ القرار
// قسم خُطى للتقنية والذكاء الاصطناعي (11 وحدة متخصصة)

import { IT_SERVICE_DECISION_BATCH_1 } from "./itServiceDecisionBatch1";
import { IT_SERVICE_DECISION_BATCH_2 } from "./itServiceDecisionBatch2";
import { IT_SERVICE_DECISION_BATCH_3 } from "./itServiceDecisionBatch3";
import type { ServiceDecisionProfile } from "./serviceDecisionTypes";

export const IT_SERVICE_DECISION_PROFILES: Record<string, ServiceDecisionProfile> = {
  ...IT_SERVICE_DECISION_BATCH_1,
  ...IT_SERVICE_DECISION_BATCH_2,
  ...IT_SERVICE_DECISION_BATCH_3
};

export function getItServiceDecisionProfile(unitId: string): ServiceDecisionProfile {
  return (
    IT_SERVICE_DECISION_PROFILES[unitId] ||
    IT_SERVICE_DECISION_BATCH_1["it-01-digital-launch"]
  );
}
