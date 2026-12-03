// frontend/src/config/featureFlags.ts
/**
 * مفتاح تفعيل/إخفاء قسم الشهادة بالكامل (الاختبار الختامي 20 سؤالاً، خطوة التأمين ومنع التكرار،
 * الشهادة المعتمدة بالباركود، وبوابة التحقق /verify).
 *
 * لإعادة تفعيل منظومة الشهادة بالكامل في أي وقت:
 * غيّر القيمة الافتراضية أدناه من false إلى true (أو اضبط VITE_ENABLE_CERTIFICATE=true).
 */
export const ENABLE_CERTIFICATE_FEATURE: boolean =
  import.meta.env.VITE_ENABLE_CERTIFICATE === "true" ? true : false;
