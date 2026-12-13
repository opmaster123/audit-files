// frontend/src/pages/LegalDocumentPage.tsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileText, ShieldCheck, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface LegalDocumentPageProps {
  mode: "privacy" | "terms";
}

export default function LegalDocumentPage({ mode }: LegalDocumentPageProps) {
  const navigate = useNavigate();
  const isPrivacy = mode === "privacy";

  useEffect(() => {
    document.title = isPrivacy
      ? "سياسة الخصوصية وحماية البيانات الشخصية | خُطى للاستشارات والتدريب"
      : "الشروط والأحكام | خُطى للاستشارات والتدريب";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        isPrivacy
          ? "سياسة الخصوصية وحماية البيانات الشخصية لمنصة خُطى للاستشارات والتدريب وفق متطلبات نظام حماية البيانات الشخصية."
          : "الشروط والأحكام المنظمة لاستخدام منصة خُطى للاستشارات والتدريب وطلب الخدمات الاستشارية والمحتوى التدريبي."
      );
    }
  }, [isPrivacy]);

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-sky-50/40 px-4 py-8 sm:py-12 font-sans text-right"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white border border-sky-200 p-1.5 shadow-xs flex items-center justify-center shrink-0">
              <img
                src="/logo-pic-nobg.webp"
                alt="شعار خُطى للاستشارات والتدريب"
                className="w-full h-full object-contain"
                decoding="async"
              />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900">
                خُطى للاستشارات والتدريب
              </div>
              <div className="text-xs font-semibold text-slate-500">
                الوثائق النظامية وحماية بيانات العملاء
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigate(isPrivacy ? "/terms" : "/privacy")}
              className="h-9 px-3.5 rounded-xl text-xs font-bold border-slate-300 cursor-pointer"
            >
              {isPrivacy ? "الشروط والأحكام" : "سياسة الخصوصية"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigate("/services")}
              className="h-9 px-3.5 rounded-xl text-xs font-black gap-1.5 border-sky-300 text-sky-900 hover:bg-sky-50 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة لبوابة الاستشارات</span>
            </Button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="rounded-3xl bg-gradient-to-l from-[#0B2239] via-[#0C457D] to-[#0F766E] text-white p-6 sm:p-8 shadow-md space-y-3">
          <Badge className="bg-white/15 text-white border border-white/30 text-xs font-bold px-3 py-1 gap-1.5">
            {isPrivacy ? <ShieldCheck className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
            <span>{isPrivacy ? "متوافق مع مبادئ نظام حماية البيانات الشخصية" : "الإطار القانوني والتنظيمي للمنصة"}</span>
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-black !text-white leading-snug">
            {isPrivacy
              ? "سياسة الخصوصية وحماية البيانات الشخصية"
              : "الشروط والأحكام لاستخدام منصة خُطى"}
          </h1>
          <p className="text-xs sm:text-sm text-sky-50/90 font-semibold">
            آخر تحديث: 2026 • تسري هذه الوثيقة على جميع زوار وعملاء منصة خُطى للاستشارات والتدريب.
          </p>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 text-sm leading-relaxed text-slate-700 font-medium">
          {isPrivacy ? (
            <>
              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  1. البيانات التي نجمعها
                </h2>
                <p>
                  عند تعبئة نموذج «أخبرنا باحتياج منشأتك» أو «حجز موعد استشارة»، تجمع خُطى البيانات اللازمة فقط لتقديم الخدمة، وتشمل: اسم المنشأة، القطاع، المدينة، عدد الفروع (اختياري)، وصف الاحتياج أو المشكلة التشغيلية، اسم المسؤول، المسمى الوظيفي، رقم الجوال، البريد الإلكتروني، وأي مستند يختار العميل إرفاقه طوعاً.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  2. الغرض من جمع ومعالجة البيانات
                </h2>
                <ul className="list-disc pr-5 space-y-1.5">
                  <li>التواصل مع المسؤول لترتيب المكالمة التشخيصية ومناقشة نطاق العمل المناسب.</li>
                  <li>إعداد العرض الفني والمالي المخصص للمنشأة عند الطلب.</li>
                  <li>متابعة حالة الطلبات والتعاقدات وجودة خدمة العملاء.</li>
                  <li>الامتثال للمتطلبات النظامية وحماية أمن المنصة ومنع إساءة الاستخدام.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  3. السرية التامة وعدم الإفصاح وعدم بيع البيانات
                </h2>
                <p>
                  لا تقوم خُطى ببيع أو تأجير أو مشاركة بيانات العملاء أو تفاصيل مشاكلهم الداخلية مع أي طرف ثالث لأغراض تسويقية أو تجارية. كما تلتزم خُطى بمعايير السرية المهنية وتوقيع اتفاقية عدم إفصاح رسمية عند بدء أي أعمال استشارية تتطلب الاطلاع على وثائق أو بيانات حساسة.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  4. حماية البيانات وتخزينها ومدة الاحتفاظ
                </h2>
                <p>
                  تُحفظ بيانات الطلبات والعروض ضمن خوادم محمية بصلاحيات وصول مقيدة لفريق خُطى المخوّل فقط، ولا يُحتفظ بالبيانات الشخصية إلا للمدة اللازمة لتحقيق الغرض الذي جُمعت من أجله أو وفق المدد النظامية المعمول بها.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  5. حقوق صاحب البيانات
                </h2>
                <p>
                  يحق لك في أي وقت طلب الاطلاع على بياناتك المسجلة لدينا، أو طلب تصحيحها وتحديثها، أو سحب موافقتك وطلب حذفها نهائياً (ما لم يكن هناك التزام نظامي أو تعاقدي يقتضي الاحتفاظ بها).
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  1. نطاق استخدام المنصة
                </h2>
                <p>
                  تتيح منصة خُطى للاستشارات والتدريب مسارين رئيسيين: بوابة الاستشارات وحلول الأعمال والتقنية للمنشآت، ورحلة التعلم التطبيقي المجانية وبنك المقابلات المهنية. لا يُعد تصفح الموقع أو إرسال نموذج طلب استشارة عقداً ملزماً إلا بعد توقيع اتفاقية أو اعتماد عرض فني ومالي رسمي من الطرفين.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  2. العروض الفنية والمالية والتسعير
                </h2>
                <p>
                  لا تُعرض أسعار ثابتة عشوائية على الموقع؛ حيث يُحدد كل عرض فني ومالي بناءً على حجم المنشأة وتعقيد النطاق وعدد الفروع والمدة الزمنية بعد الجلسة التشخيصية. تكون العروض الصادرة سارية للمدة المحددة في وثيقة العرض نفسه.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  3. طبيعة المخرجات وحدود المسؤولية المهنية
                </h2>
                <p>
                  تلتزم خُطى بتقديم خدماتها الاستشارية وفق أعلى المعايير المهنية والأطر الدولية المعتمدة؛ ومع ذلك، فإن التنفيذ الفعلي للتوصيات والتزام المنشأة باللوائح الرقابية يظل مسؤولية الإدارة التنفيذية للعميل، ولا تقدم خُطى وعوداً مطلقة بنتائج خارجة عن سيطرتها المهنية.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  4. حقوق الملكية الفكرية
                </h2>
                <p>
                  جميع النصوص، الهياكل، المنهجيات، المصادر التدريبية، التصاميم، والمخرجات المعروضة على المنصة محمية بحقوق الملكية الفكرية لخُطى للاستشارات والتدريب، ولا يجوز إعادة نسخها أو بيعها أو إعادة نشرها تجارياً دون إذن خطي مسبق.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-950">
                  5. التحديثات والتعديلات
                </h2>
                <p>
                  تحتفظ خُطى بحق تحديث هذه الشروط أو سياسة الخصوصية عند الحاجة التنظيمية أو التشغيلية، مع نشر النسخة المحدّثة على هذه الصفحة فور اعتمادها.
                </p>
              </section>
            </>
          )}

          {/* Contact Box */}
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <div className="font-black text-slate-900 text-sm">
                  للاستفسار عن الخصوصية أو طلب تعديل / حذف البيانات
                </div>
                <p className="text-xs text-slate-600 font-semibold mt-0.5">
                  تواصل مباشرة مع مسؤول حماية البيانات والامتثال لدى خُطى للاستشارات والتدريب.
                </p>
              </div>
            </div>
            <a
              href="mailto:advisory@khuta.sa"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-sky-300 text-sky-900 font-mono font-bold text-xs shadow-2xs hover:bg-sky-100 shrink-0"
              dir="ltr"
            >
              <Mail className="w-4 h-4 text-sky-700" />
              <span>advisory@khuta.sa</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
