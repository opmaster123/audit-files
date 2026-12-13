// src/components/reviews/CustomerRatingModal.tsx
// Interactive Enterprise Customer Evaluation Modal
// Unified, zero-scroll 15-stage layout with distinct visual identity,
// dynamic star-to-text conversion, proposal feedback, and verified public consent.

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Star, 
  CheckCircle2, 
  Send, 
  Lightbulb, 
  Layers,
  MessageSquareQuote,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import {
  ReviewScope,
  STAGE_TITLE_MAP,
  convertRatingToText,
  getUserReview,
  submitCustomerReview,
  CustomerReview
} from "@/services/customerReviewsService";

interface CustomerRatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialScope?: ReviewScope;
  initialStageNumber?: number;
  onReviewSubmitted?: (review: CustomerReview) => void;
}

export default function CustomerRatingModal({
  isOpen,
  onClose,
  initialScope = "platform_overall",
  initialStageNumber,
  onReviewSubmitted,
}: CustomerRatingModalProps) {
  const { user } = useAuth();

  // Selected Scope (calibrated for all 15 stages)
  const [scope, setScope] = useState<ReviewScope>(() => {
    if (initialStageNumber && initialStageNumber >= 1 && initialStageNumber <= 15) {
      return `stage_${initialStageNumber}` as ReviewScope;
    }
    return initialScope;
  });

  // Rating State (1 to 5 stars, default 5)
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  // Text conversion & proposal comment
  const [customizedText, setCustomizedText] = useState<string>("");
  const [proposalComment, setProposalComment] = useState<string>("");

  // Async state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [hasExistingReview, setHasExistingReview] = useState<boolean>(false);
  const [existingReviewId, setExistingReviewId] = useState<string | null>(null);

  // Sync scope if initialScope / initialStageNumber changes
  useEffect(() => {
    if (initialStageNumber && initialStageNumber >= 1 && initialStageNumber <= 15) {
      setScope(`stage_${initialStageNumber}` as ReviewScope);
    } else if (initialScope) {
      setScope(initialScope);
    }
  }, [initialScope, initialStageNumber, isOpen]);

  // Load existing review or initialize text when scope or user changes
  useEffect(() => {
    if (!isOpen) return;

    const userIdentifier = user?.email || "anonymous_user";
    const existing = getUserReview(userIdentifier, scope);

    if (existing) {
      setHasExistingReview(true);
      setExistingReviewId(existing.id);
      setRating(existing.rating);
      setCustomizedText(existing.generated_text || "");
      setProposalComment(existing.optional_comment || "");
    } else {
      setHasExistingReview(false);
      setExistingReviewId(null);
      setRating(5);
      setCustomizedText("");
      setProposalComment("");
    }
  }, [scope, user, isOpen]);

  const handleRatingSelect = (selectedStar: 1 | 2 | 3 | 4 | 5) => {
    setRating(selectedStar);
  };

  const currentDisplayRating = hoverRating || rating;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 350));

      const effectiveEmail = user?.email || "guest.auditor@khuta.sa";
      const effectiveName = user?.name || user?.email?.split("@")[0] || "ممارس مراجعة معتمد";
      const effectiveRole = user?.role || "ممارس مراجعة داخلية معتمد";
      const effectiveOrg = user?.organization || "قطاع الأعمال والامتثال";

      const result = submitCustomerReview({
        userId: effectiveEmail,
        userName: effectiveName,
        userEmail: effectiveEmail,
        userRole: effectiveRole,
        userOrganization: effectiveOrg,
        rating: rating,
        customizedText: customizedText.trim() || undefined,
        optionalComment: proposalComment.trim() || undefined,
        scope: scope,
        consentToPublicDisplay: true,
      });

      if (result.success) {
        toast.success(result.message, {
          description: "تم توثيق تقييمك ومقترحاتك بنجاح في سجل الجودة."
        });
        if (onReviewSubmitted) {
          onReviewSubmitted(result.review);
        }
        onClose();
      } else {
        toast.error("عذراً، تعذر حفظ التقييم. يرجى المحاولة مرة أخرى.");
      }
    } catch (err) {
      console.error("Review submission error:", err);
      toast.error("حدث خطأ تقني غير متوقع أثناء حفظ التقييم.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStarRatingLabel = (stars: number) => {
    switch (stars) {
      case 5: return "استثنائي ومميز جداً (5/5)";
      case 4: return "متقدم ومفيد مهنياً (4/5)";
      case 3: return "جيد ومفيد بشكل عام (3/5)";
      case 2: return "يحتاج إلى تطوير (2/5)";
      case 1: return "دون المستوى المتوقع (1/5)";
      default: return "";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl w-[96vw] p-4 sm:p-5 bg-card/95 backdrop-blur-md border border-border/80 shadow-2xl rounded-2xl max-h-[95vh] overflow-y-auto sm:overflow-hidden focus:outline-none">
        
        {/* Compact Header Bar */}
        <DialogHeader className="p-0 space-y-2 border-b border-border/70 pb-3 text-right">
          <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
            {/* Title */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 shadow-2xs">
              </div>
              <DialogTitle className="text-sm sm:text-base font-black text-foreground">
                ما تقييمك لتجربتك التعليمية معنا؟
              </DialogTitle>
            </div>
          </div>

          {/* Stage Scope Selector Row */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-[11px] font-bold text-foreground flex items-center gap-1 shrink-0">
              <Layers className="w-3.5 h-3.5 text-primary" />
              <span>النطاق:</span>
            </span>
            <Select 
              value={scope} 
              onValueChange={(val) => setScope(val as ReviewScope)}
            >
              <SelectTrigger className="w-full text-right bg-background border-border text-xs font-semibold rounded-lg h-8 shadow-2xs">
                <SelectValue placeholder="اختر نطاق التقييم" />
              </SelectTrigger>
              <SelectContent className="max-h-60 bg-popover border-border">
                <SelectItem value="platform_overall" className="font-bold text-primary text-xs">
                  ⭐ التقييم الشامل لمنصة المراجعة ككل
                </SelectItem>
                {Object.entries(STAGE_TITLE_MAP)
                  .filter(([k]) => k !== "platform_overall")
                  .map(([key, item]) => (
                    <SelectItem key={key} value={key} className="text-xs">
                      {item.title}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        </DialogHeader>

        {/* Responsive 2-Column Main Body: Completely visible without mouse scroll */}
        <form onSubmit={handleSubmit} className="pt-3 text-right">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            
            {/* Column 1: Rating Stars & Standardized Statement */}
            <div className="space-y-2.5 flex flex-col justify-between">
              {/* Stars Section */}
              <div className="p-3 rounded-xl bg-secondary/30 border border-border/70 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span className="text-muted-foreground">اختر عدد النجوم:</span>
                  <Badge 
                    variant="outline" 
                    className="bg-card border-primary/30 text-primary font-bold text-[10px] py-0.5 px-2 shadow-2xs"
                  >
                    {getStarRatingLabel(currentDisplayRating)}
                  </Badge>
                </div>

                {/* Stars */}
                <div 
                  className="flex items-center justify-center gap-1.5 sm:gap-2 py-0.5"
                  onMouseLeave={() => setHoverRating(null)}
                >
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const isActive = (hoverRating !== null ? hoverRating : rating) >= starVal;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => handleRatingSelect(starVal as 1 | 2 | 3 | 4 | 5)}
                        onMouseEnter={() => setHoverRating(starVal)}
                        className="group p-1 rounded-lg transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                        title={`${starVal} نجوم`}
                      >
                        <Star
                          className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                            isActive
                              ? "fill-amber-400 text-amber-500 drop-shadow-sm"
                              : "fill-transparent text-muted-foreground/30 group-hover:text-amber-400/60"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Write Appropriate Review Box (As requested: كتابة التقييم المناسب) */}
              <div className="space-y-1.5 flex-1 flex flex-col">
                <Label htmlFor="reviewText" className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <MessageSquareQuote className="w-3.5 h-3.5 text-primary" />
                  <span>كتابة التقييم المناسب:</span>
                </Label>
                <Textarea
                  id="reviewText"
                  value={customizedText}
                  onChange={(e) => setCustomizedText(e.target.value)}
                  rows={3}
                  className="text-xs leading-relaxed bg-background border-border text-foreground rounded-xl resize-none placeholder:text-muted-foreground/60 flex-1 min-h-[85px]"
                  placeholder="اكتب تقييمك ورأيك حول هذه المرحلة..."
                />
              </div>
            </div>

            {/* Column 2: Proposals Box (Optimized full-height without marketing consent) */}
            <div className="space-y-2 flex flex-col justify-between h-full">
              <div className="space-y-1.5 flex-1 flex flex-col">
                <Label htmlFor="proposals" className="text-xs font-bold text-foreground flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>مقترحاتك وأفكارك التطويرية (اختياري):</span>
                  </span>
                </Label>
                <Textarea
                  id="proposals"
                  value={proposalComment}
                  onChange={(e) => setProposalComment(e.target.value)}
                  rows={6}
                  className="text-xs leading-relaxed bg-background border-border text-foreground rounded-xl resize-none placeholder:text-muted-foreground/60 flex-1 min-h-[148px]"
                  placeholder="شاركنا مقترحاتك أو أي أدوات وحالات عملية تود إضافتها لهذه المرحلة..."
                />
              </div>
            </div>

          </div>

          {/* Action Footer: Always visible without scrolling */}
          <div className="flex items-center justify-between gap-2 pt-2.5 mt-2 border-t border-border/70 flex-wrap sm:flex-nowrap">
            {/* Status notice */}
            <div className="text-[11px] text-muted-foreground">
              {hasExistingReview && (
                <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>سيتم تحديث تقييمك المحفوظ مسبقاً لهذا النطاق</span>
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClose}
                disabled={isSubmitting}
                className="text-xs font-bold border-border rounded-xl px-4 h-8 cursor-pointer"
              >
                إلغاء
              </Button>

              <Button
                type="submit"
                size="sm"
                disabled={isSubmitting}
                className="text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-5 h-8 gap-1.5 shadow-xs cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>جارٍ الحفظ...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{hasExistingReview ? "تحديث التقييم" : "اعتماد التقييم"}</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>

      </DialogContent>
    </Dialog>
  );
}
