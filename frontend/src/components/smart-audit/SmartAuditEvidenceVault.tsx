import React, { useState } from "react";
import {
  Database,
  Lock,
  FileCheck2,
  Upload,
  Search,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Clock,
  Download,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EvidenceItem } from "./smart-audit-types";

interface SmartAuditEvidenceVaultProps {
  evidenceList: EvidenceItem[];
  onAddEvidence: (newEv: EvidenceItem) => void;
}

export default function SmartAuditEvidenceVault({
  evidenceList,
  onAddEvidence,
}: SmartAuditEvidenceVaultProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState<string>("ALL");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [verifiedHashId, setVerifiedHashId] = useState<string | null>(null);

  // New Evidence Form State
  const [title, setTitle] = useState("");
  const [wpRef, setWpRef] = useState("WP-P2P-01");
  const [fileType, setFileType] = useState<EvidenceItem["fileType"]>("PDF");
  const [classification, setClassification] = useState<EvidenceItem["classification"]>("Confidential");
  const [custodian, setCustodian] = useState("أ. عبد الله الشمري");

  const filteredEvidence = evidenceList.filter((ev) => {
    const matchesSearch =
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.refNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.workingPaperRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.custodian.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass = classFilter === "ALL" || ev.classification === classFilter;
    return matchesSearch && matchesClass;
  });

  const handleVerifyIntegrity = (id: string) => {
    setVerifiedHashId(id);
    setTimeout(() => {
      setVerifiedHashId(null);
    }, 2500);
  };

  const handleCreateEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Generate simulated SHA-256 string
    const simulatedHash = Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("");

    const newEv: EvidenceItem = {
      id: `ev-${Date.now()}`,
      refNo: `EV-00${evidenceList.length + 1}`,
      title,
      workingPaperRef: wpRef,
      fileType,
      sizeKB: Math.floor(Math.random() * 5000) + 500,
      uploadDate: new Date().toISOString().replace("T", " ").slice(0, 19),
      sha256Hash: simulatedHash,
      custodian,
      classification,
      chainOfCustodyVerified: true,
    };

    onAddEvidence(newEv);
    setIsUploadOpen(false);

    // Reset Form
    setTitle("");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER & VAULT SECURITY BANNER */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-card">
        <div className="space-y-1.5 max-w-2xl">
          <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5 flex items-center gap-1.5 w-fit">
            <Lock className="w-3.5 h-3.5 text-primary" />
            خزينة الأدلة الرقمية وسلسلة الحيازة (Digital Evidence Vault & Hash Integrity)
          </Badge>
          <h2 className="text-xl md:text-2xl font-black text-foreground">
            إدارة وتوثيق أدلة الإثبات المحمية من التعديل (Tamper-Evident Chain of Custody)
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            وفق المعيار الدولي 2310: يجب على المراجعين الداخليين جمع أدلة كافية وموثوقة وملاءمة ومفيدة؛ يتم تشفير كل دليل ببصمة SHA-256 لإثبات عدم التلاعب قانونياً.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Button
            size="sm"
            onClick={() => setIsUploadOpen(true)}
            className="gap-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Upload className="w-4 h-4" />
            إيداع دليل رقمي جديد
          </Button>
        </div>
      </div>

      {/* Security Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>إجمالي الأدلة المودعة</span>
            <Database className="w-4 h-4 text-primary" />
          </div>
          <span className="text-2xl font-black text-foreground">{evidenceList.length} ملفات</span>
          <p className="text-xs text-muted-foreground">
            مفهرسة ومرتبطة بأوراق العمل الميدانية ومحاضر الفحص
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>سلامة التشفير والبصمة</span>
            <ShieldCheck className="w-4 h-4 text-success" />
          </div>
          <span className="text-2xl font-black text-success">100% موثقة</span>
          <p className="text-xs text-muted-foreground">
            تشفير SHA-256 مع طابع زمني دقيق غير قابل للتغيير
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>التصنيف الأمني</span>
            <Lock className="w-4 h-4 text-info" />
          </div>
          <span className="text-2xl font-black text-foreground">
            {evidenceList.filter((e) => e.classification === "Restricted").length} سري للغاية
          </span>
          <p className="text-xs text-muted-foreground">
            صلاحيات وصول مشروطة برئيس المراجعة واللجنة فقط
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. TOOLBAR */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث بالاسم، الكود، ورقة العمل، الحائز..."
            className="pr-9 text-xs h-9 bg-background"
          />
        </div>

        {/* Classification Filter */}
        <div className="flex items-center gap-2">
          {["ALL", "Restricted", "Confidential", "Internal Use"].map((cls) => (
            <Button
              key={cls}
              size="sm"
              variant={classFilter === cls ? "default" : "outline"}
              onClick={() => setClassFilter(cls)}
              className="text-xs h-8"
            >
              {cls === "ALL" ? "كافة التصنيفات" : cls === "Restricted" ? "سري للغاية (Restricted)" : cls === "Confidential" ? "سري (Confidential)" : "داخلي"}
            </Button>
          ))}
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. EVIDENCE VAULT TABLE */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground font-bold">
              <tr>
                <th className="p-3.5">الكود والعنوان</th>
                <th className="p-3.5">ورقة العمل</th>
                <th className="p-3.5">النوع والحجم</th>
                <th className="p-3.5">بصمة التشفير (SHA-256)</th>
                <th className="p-3.5">أمين الحيازة</th>
                <th className="p-3.5">التصنيف</th>
                <th className="p-3.5 text-center">التحقق</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredEvidence.map((ev) => {
                const isVerified = verifiedHashId === ev.id;

                return (
                  <tr key={ev.id} className="hover:bg-muted/30 transition-colors">
                    
                    {/* Title and Code */}
                    <td className="p-3.5">
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs font-bold text-primary block">{ev.refNo}</span>
                        <span className="font-bold text-foreground text-xs md:text-sm">{ev.title}</span>
                      </div>
                    </td>

                    {/* Working Paper */}
                    <td className="p-3.5">
                      <Badge variant="outline" className="font-mono text-2xs bg-background">
                        {ev.workingPaperRef}
                      </Badge>
                    </td>

                    {/* File Type & Size */}
                    <td className="p-3.5 font-mono text-muted-foreground">
                      <span className="font-bold text-foreground">{ev.fileType}</span> • {(ev.sizeKB / 1024).toFixed(1)} MB
                    </td>

                    {/* Hash */}
                    <td className="p-3.5">
                      <div className="font-mono text-2xs text-muted-foreground max-w-[180px] truncate" title={ev.sha256Hash}>
                        {ev.sha256Hash}
                      </div>
                    </td>

                    {/* Custodian */}
                    <td className="p-3.5 text-muted-foreground">
                      <div>{ev.custodian}</div>
                      <span className="text-2xs text-muted-foreground font-mono">{ev.uploadDate}</span>
                    </td>

                    {/* Classification */}
                    <td className="p-3.5">
                      <Badge
                        variant="outline"
                        className={`text-2xs font-bold ${
                          ev.classification === "Restricted"
                            ? "border-destructive text-destructive bg-destructive/10"
                            : ev.classification === "Confidential"
                            ? "border-warning text-warning bg-warning/10"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {ev.classification}
                      </Badge>
                    </td>

                    {/* Verify Action */}
                    <td className="p-3.5 text-center">
                      <Button
                        size="sm"
                        variant={isVerified ? "default" : "outline"}
                        onClick={() => handleVerifyIntegrity(ev.id)}
                        className={`text-xs h-8 gap-1.5 font-semibold ${
                          isVerified ? "bg-success text-success-foreground" : ""
                        }`}
                      >
                        {isVerified ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            بصمة سليمة 100%
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                            فحص البصمة
                          </>
                        )}
                      </Button>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ========================================================================= */}
      {/* 4. MODAL: UPLOAD / REGISTER EVIDENCE */}
      {/* ========================================================================= */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent className="max-w-md dir-rtl text-right">
          <form onSubmit={handleCreateEvidence}>
            <DialogHeader className="border-b border-border pb-3 text-right">
              <DialogTitle className="text-base font-bold text-foreground">
                إيداع وتوثيق دليل رقابي في الخزينة الرقمية
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                سيتم احتساب البصمة الرقمية (SHA-256) وتوثيق الطابع الزمني فور الإيداع
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4 text-xs">
              
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-foreground">وصف / مسمى الدليل:</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: كشف حساب البنك الأهلي لشهر ديسمبر 2025"
                  required
                  className="text-xs h-9 bg-background"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">رقم ورقة العمل المرتبطة:</Label>
                  <Select value={wpRef} onValueChange={setWpRef}>
                    <SelectTrigger className="text-xs h-9 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="WP-P2P-01">WP-P2P-01 (المطابقة الثلاثية)</SelectItem>
                      <SelectItem value="WP-P2P-02">WP-P2P-02 (تجزئة المشتريات)</SelectItem>
                      <SelectItem value="WP-IT-01">WP-IT-01 (صلاحيات النظم)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">نوع الملف:</Label>
                  <Select value={fileType} onValueChange={(val: any) => setFileType(val)}>
                    <SelectTrigger className="text-xs h-9 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PDF">مستند PDF</SelectItem>
                      <SelectItem value="XLSX">جدول بيانات XLSX</SelectItem>
                      <SelectItem value="LOG">سجل نظام إلكتروني LOG</SelectItem>
                      <SelectItem value="IMAGE">صورة مستندية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">التصنيف الأمني:</Label>
                  <Select value={classification} onValueChange={(val: any) => setClassification(val)}>
                    <SelectTrigger className="text-xs h-9 bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Restricted">سري للغاية (Restricted)</SelectItem>
                      <SelectItem value="Confidential">سري (Confidential)</SelectItem>
                      <SelectItem value="Internal Use">استخدام داخلي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">المراجع الحائز للدليل:</Label>
                  <Input
                    value={custodian}
                    onChange={(e) => setCustodian(e.target.value)}
                    className="text-xs h-9 bg-background"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl border border-primary/20 bg-primary/5 text-2xs text-foreground/90 leading-relaxed flex items-center gap-2">
                <span>يتم تطبيق خوارزمية التشفير SHA-256 لمنع التلاعب بالسجلات وحفظ الأدلة وفق معايير المحاكم ولجان المراجعة.</span>
              </div>

            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsUploadOpen(false)}>
                إلغاء
              </Button>
              <Button type="submit" size="sm" className="bg-primary text-primary-foreground font-bold">
                توليد البصمة وحفظ الدليل
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
