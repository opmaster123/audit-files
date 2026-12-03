import React, { useCallback, useEffect, useMemo, useState } from "react";
import type {
  FileFormat,
  FileNode,
  FileTreeNode,
  FolderNode,
} from "@shared/dtos-and-types/files";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  Download,
  File,
  FileCheck,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Loader2,
  Lock,
  MessageCircle,
  RefreshCw,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

interface AuditToolkitModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier?: "specialized" | "comprehensive" | "enterprise";
  onOpenCheckoutModal?: (tier?: string) => void;
}

const WHATSAPP_NUMBER = "201287816094";

const FORMAT_FILTERS: Array<{ value: "ALL" | FileFormat; label: string }> = [
  { value: "ALL", label: "الكل" },
  { value: "PDF", label: "PDF" },
  { value: "XLSX", label: "XLSX" },
  { value: "DOCX", label: "DOCX" },
  { value: "OTHER", label: "أخرى" },
];

function getFileStyle(format: FileFormat) {
  switch (format) {
    case "PDF":
      return {
        label: "PDF",
        badgeClass: "bg-rose-600 text-white",
        cardClass: "border-rose-200/80 hover:border-rose-400 bg-card",
        iconBoxClass: "bg-rose-500/10 text-rose-600 border-rose-300/70",
        Icon: FileCheck,
      };
    case "XLSX":
      return {
        label: "XLSX",
        badgeClass: "bg-emerald-600 text-white",
        cardClass: "border-emerald-200/80 hover:border-emerald-400 bg-card",
        iconBoxClass: "bg-emerald-500/10 text-emerald-600 border-emerald-300/70",
        Icon: FileSpreadsheet,
      };
    case "DOCX":
      return {
        label: "DOCX",
        badgeClass: "bg-blue-600 text-white",
        cardClass: "border-blue-200/80 hover:border-blue-400 bg-card",
        iconBoxClass: "bg-blue-500/10 text-blue-600 border-blue-300/70",
        Icon: FileText,
      };
    default:
      return {
        label: "FILE",
        badgeClass: "bg-slate-600 text-white",
        cardClass: "border-slate-200/80 hover:border-slate-400 bg-card",
        iconBoxClass: "bg-slate-500/10 text-slate-600 border-slate-300/70",
        Icon: File,
      };
  }
}

function findFolderByPath(root: FolderNode, pathStack: string[]): FolderNode {
  let current: FolderNode = root;
  for (const segment of pathStack) {
    const next = current.children.find(
      (child): child is FolderNode =>
        child.type === "folder" && child.name === segment,
    );
    if (!next) break;
    current = next;
  }
  return current;
}

function collectMatches(
  node: FolderNode,
  query: string,
  format: "ALL" | FileFormat,
  out: FileTreeNode[] = [],
): FileTreeNode[] {
  const normalizedQuery = query.trim().toLowerCase();

  for (const child of node.children) {
    if (child.type === "folder") {
      if (
        format === "ALL" &&
        normalizedQuery &&
        (child.name.toLowerCase().includes(normalizedQuery) ||
          child.path.toLowerCase().includes(normalizedQuery))
      ) {
        out.push(child);
      }
      collectMatches(child, query, format, out);
    } else {
      const formatMatches = format === "ALL" || child.format === format;
      const queryMatches =
        !normalizedQuery ||
        child.name.toLowerCase().includes(normalizedQuery) ||
        child.title.toLowerCase().includes(normalizedQuery) ||
        child.path.toLowerCase().includes(normalizedQuery);
      if (formatMatches && queryMatches) {
        out.push(child);
      }
    }
  }

  return out;
}

export const AuditToolkitModal: React.FC<AuditToolkitModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { user, isLoggedIn } = useAuth();
  const isPaid = Boolean(user?.paid);
  const [tree, setTree] = useState<FolderNode | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pathStack, setPathStack] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFormat, setActiveFormat] = useState<"ALL" | FileFormat>("ALL");

  const loadData = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    try {
      const treeRes = await fetch("/api/files/tree", { signal });

      if (!treeRes.ok) {
        throw new Error(`HTTP ${treeRes.status}`);
      }

      const data = (await treeRes.json()) as FolderNode;
      if (signal?.aborted) return;

      setTree(data);
    } catch (err) {
      if (signal?.aborted) return;
      if (err instanceof DOMException && err.name === "AbortError") return;
      setTree(null);
      setError("تعذر تحميل شجرة الملفات من الخادم");
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setPathStack([]);
      setSearchQuery("");
      setActiveFormat("ALL");
      return;
    }

    const controller = new AbortController();
    void loadData(controller.signal);
    return () => controller.abort();
  }, [isOpen, loadData]);

  const handleReload = () => {
    setPathStack([]);
    setSearchQuery("");
    setActiveFormat("ALL");
    void loadData();
  };

  const hasContent = Boolean(
    tree && (tree.totalFiles > 0 || tree.totalFolders > 0),
  );

  const isFiltering = searchQuery.trim().length > 0 || activeFormat !== "ALL";

  const currentFolder = useMemo(() => {
    if (!tree) return null;
    return findFolderByPath(tree, pathStack);
  }, [tree, pathStack]);

  const displayedItems = useMemo<FileTreeNode[]>(() => {
    if (!tree || !currentFolder) return [];
    if (isFiltering) {
      return collectMatches(tree, searchQuery, activeFormat);
    }
    return currentFolder.children;
  }, [tree, currentFolder, isFiltering, searchQuery, activeFormat]);

  const displayedFolders = useMemo(
    () =>
      displayedItems.filter(
        (item): item is FolderNode => item.type === "folder",
      ),
    [displayedItems],
  );

  const displayedFiles = useMemo(
    () =>
      displayedItems.filter((item): item is FileNode => item.type === "file"),
    [displayedItems],
  );

  const handleOpenFolder = (folder: FolderNode) => {
    if (isFiltering) {
      setPathStack(folder.path ? folder.path.split("/") : []);
      setSearchQuery("");
      setActiveFormat("ALL");
    } else {
      setPathStack((prev) => [...prev, folder.name]);
    }
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "مرحباً، أود الاستفسار عن ملفات ومجلدات خُطى.",
  )}`;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-6xl w-[96vw] max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-primary/25 bg-card text-right font-sans scrollbar-thin shadow-2xl"
        dir="rtl"
      >
        {/* Header */}
        <div className="sticky top-0 z-30 bg-gradient-to-l from-[#06152B] via-[#0A2347] to-[#0F356B] text-white px-4 sm:px-6 py-4 border-b border-white/15 shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                {tree && hasContent ? (
                  <>
                    <Badge className="bg-amber-400 text-slate-950 font-black text-[11px] px-2.5 py-0.5">
                      {tree.totalFolders} مجلد • {tree.totalFiles} ملف
                    </Badge>
                    <Badge className="bg-white/15 border border-white/25 text-white font-bold text-[11px] px-2.5 py-0.5">
                      {tree.totalSize}
                    </Badge>
                  </>
                ) : (
                  <Badge className="bg-white/15 border border-white/25 text-sky-100 font-bold text-[11px] px-2.5 py-0.5">
                    مكتبة ملفات خُطى
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-base sm:text-xl font-black text-white">
                تصفح ملفات ومجلدات خُطى
              </DialogTitle>
              <DialogDescription className="text-xs text-sky-200/90 font-medium">
                استعراض الهيكل الكامل للمجلدات والملفات كما هي منظمة على الخادم
              </DialogDescription>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              {isLoggedIn && isPaid && hasContent && (
                <a
                  href="/api/files/download"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-md transition-all shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>تحميل كامل الملفات (ZIP)</span>
                </a>
              )}

              {isLoggedIn && !isPaid && (
                <span className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-400/20 border border-amber-300/50 text-amber-200 font-black text-xs shrink-0">
                  <Lock className="w-4 h-4" />
                  <span>يرجى الدفع لتحميل الملفات</span>
                </span>
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReload}
                disabled={loading}
                className="h-9 px-3 rounded-2xl border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-bold gap-1.5 cursor-pointer"
              >
                <RefreshCw
                  className={cn("w-3.5 h-3.5", loading && "animate-spin")}
                />
                <span>تحديث</span>
              </Button>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-2xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all shrink-0 border border-emerald-400/30"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>واتساب</span>
              </a>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {loading ? (
            <div className="space-y-4 py-4">
              <div className="flex items-center justify-center gap-2 text-sm font-bold text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <span>جاري تحميل شجرة الملفات من الخادم...</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-32 rounded-2xl border border-border bg-secondary/40 animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="max-w-lg mx-auto my-8 p-6 sm:p-8 rounded-3xl border border-rose-200 bg-rose-50/50 dark:bg-rose-950/20 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/15 text-rose-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-black text-foreground">
                  {error}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  يرجى التأكد من تشغيل الخادم ثم إعادة المحاولة.
                </p>
              </div>
              <Button
                type="button"
                onClick={handleReload}
                className="rounded-xl gap-1.5 font-black text-xs cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>إعادة المحاولة</span>
              </Button>
            </div>
          ) : !tree || !hasContent ? (
            <div className="max-w-xl mx-auto my-8 p-6 sm:p-8 rounded-3xl border-2 border-dashed border-border bg-secondary/20 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 text-amber-600 flex items-center justify-center mx-auto">
                <FolderOpen className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-xl font-black text-foreground">
                  لا توجد ملفات أو مجلدات متاحة حالياً
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  سيتم عرض جميع المجلدات والملفات بترتيبها الكامل هنا تلقائياً
                  فور إضافتها على الخادم.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={handleReload}
                className="rounded-xl gap-1.5 font-bold text-xs cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>تحديث</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Breadcrumb + Search & Format Filters */}
              <div className="space-y-3 bg-secondary/30 p-3 rounded-2xl border border-border">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 flex-wrap text-xs">
                    {pathStack.length > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setPathStack((prev) => prev.slice(0, -1))
                        }
                        className="h-7 px-2.5 rounded-lg text-[11px] font-black gap-1 cursor-pointer ml-1"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>للأعلى</span>
                      </Button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setPathStack([]);
                        setSearchQuery("");
                        setActiveFormat("ALL");
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded-lg font-black transition-colors cursor-pointer",
                        pathStack.length === 0 && !isFiltering
                          ? "bg-[#06152B] text-white"
                          : "text-foreground hover:bg-secondary",
                      )}
                    >
                      الرئيسية
                    </button>

                    {pathStack.map((segment, index) => {
                      const isLast = index === pathStack.length - 1;
                      return (
                        <React.Fragment key={`${segment}-${index}`}>
                          <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                          <button
                            type="button"
                            onClick={() =>
                              setPathStack((prev) => prev.slice(0, index + 1))
                            }
                            className={cn(
                              "px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer",
                              isLast && !isFiltering
                                ? "bg-[#06152B] text-white font-black"
                                : "text-foreground hover:bg-secondary",
                            )}
                          >
                            {segment}
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <span className="text-[11px] font-bold text-muted-foreground">
                    {isFiltering
                      ? `نتائج البحث: ${displayedItems.length}`
                      : currentFolder
                        ? `${currentFolder.totalFolders} مجلد • ${currentFolder.totalFiles} ملف`
                        : ""}
                  </span>
                </div>

                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 pt-2 border-t border-border/60">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {FORMAT_FILTERS.map((filter) => (
                      <button
                        key={filter.value}
                        type="button"
                        onClick={() => setActiveFormat(filter.value)}
                        className={cn(
                          "px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border",
                          activeFormat === filter.value
                            ? "bg-[#06152B] text-white border-[#06152B]"
                            : "bg-card text-foreground border-border hover:bg-secondary",
                        )}
                      >
                        {filter.label}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full md:w-64 shrink-0">
                    <Search className="w-3.5 h-3.5 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث باسم المجلد أو الملف..."
                      className="pr-8 h-9 text-xs rounded-xl bg-card"
                    />
                  </div>
                </div>
              </div>

              {/* Empty Subfolder / Empty Search Result */}
              {displayedItems.length === 0 ? (
                <div className="max-w-md mx-auto my-6 p-6 rounded-2xl border border-dashed border-border bg-secondary/20 text-center space-y-3">
                  <FolderOpen className="w-10 h-10 text-amber-500 mx-auto" />
                  <p className="text-sm font-black text-foreground">
                    {isFiltering
                      ? "لا توجد نتائج مطابقة للبحث"
                      : "هذا المجلد فارغ"}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (isFiltering) {
                        setSearchQuery("");
                        setActiveFormat("ALL");
                      } else {
                        setPathStack((prev) => prev.slice(0, -1));
                      }
                    }}
                    className="rounded-xl text-xs font-bold cursor-pointer"
                  >
                    {isFiltering ? "مسح الفلتر" : "العودة للمجلد السابق"}
                  </Button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Folders */}
                  {displayedFolders.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-black text-muted-foreground">
                        المجلدات ({displayedFolders.length})
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        {displayedFolders.map((folder) => {
                          const isEmpty =
                            folder.totalFiles === 0 &&
                            folder.totalFolders === 0;
                          return (
                            <button
                              key={folder.path || folder.name}
                              type="button"
                              onClick={() => handleOpenFolder(folder)}
                              className="group p-3.5 rounded-2xl border border-border bg-card hover:border-amber-400 hover:bg-amber-50/30 dark:hover:bg-amber-950/20 hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center justify-between gap-2"
                            >
                              <div className="w-14 h-12 flex items-center justify-center">
                                <svg
                                  viewBox="0 0 64 52"
                                  className="w-full h-full drop-shadow-xs group-hover:scale-105 transition-transform"
                                >
                                  <path
                                    d="M4 10C4 6.68629 6.68629 4 10 4H24L30 10H54C57.3137 10 60 12.6863 60 16V42C60 45.3137 57.3137 48 54 48H10C6.68629 48 4 45.3137 4 42V10Z"
                                    fill="#F59E0B"
                                  />
                                  <path
                                    d="M4 16H60V42C60 45.3137 57.3137 48 54 48H10C6.68629 48 4 45.3137 4 42V16Z"
                                    fill="#FBBF24"
                                  />
                                </svg>
                              </div>

                              <div className="space-y-1 w-full">
                                <span className="text-xs font-black text-foreground leading-snug line-clamp-2 block group-hover:text-primary transition-colors">
                                  {folder.name}
                                </span>
                                {isFiltering && (
                                  <span
                                    className="text-[10px] text-muted-foreground line-clamp-1 block"
                                    dir="auto"
                                  >
                                    {folder.path}
                                  </span>
                                )}
                              </div>

                              <div className="w-full pt-1.5 border-t border-border/60 flex items-center justify-between text-[10px] font-bold text-muted-foreground gap-1">
                                {isEmpty ? (
                                  <span className="mx-auto text-amber-700 dark:text-amber-300">
                                    مجلد فارغ
                                  </span>
                                ) : (
                                  <>
                                    <span>
                                      {folder.totalFiles} ملف
                                      {folder.totalFolders > 0
                                        ? ` • ${folder.totalFolders} مجلد`
                                        : ""}
                                    </span>
                                    <span>{folder.totalSize}</span>
                                  </>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Files (View-only; no single-file download) */}
                  {displayedFiles.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-black text-muted-foreground">
                        الملفات ({displayedFiles.length})
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {displayedFiles.map((file) => {
                          const style = getFileStyle(file.format);
                          const FileIcon = style.Icon;
                          return (
                            <div
                              key={file.path}
                              className={cn(
                                "p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 shadow-xs",
                                style.cardClass,
                              )}
                            >
                              <div className="flex items-start gap-3">
                                <div
                                  className={cn(
                                    "w-11 h-11 rounded-xl border flex items-center justify-center shrink-0",
                                    style.iconBoxClass,
                                  )}
                                >
                                  <FileIcon className="w-5 h-5" />
                                </div>
                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={cn(
                                        "px-2 py-0.5 rounded-md font-mono font-black text-[10px]",
                                        style.badgeClass,
                                      )}
                                    >
                                      {style.label}
                                    </span>
                                    <span className="text-[11px] text-muted-foreground font-bold shrink-0">
                                      {file.fileSize}
                                    </span>
                                  </div>
                                  <h5 className="text-xs sm:text-sm font-black text-foreground leading-snug line-clamp-2">
                                    {file.title}
                                  </h5>
                                  <p className="text-[11px] text-muted-foreground font-medium">
                                    {file.label}
                                  </p>
                                  {isFiltering && (
                                    <p
                                      className="text-[10px] text-muted-foreground/80 line-clamp-1"
                                      dir="auto"
                                    >
                                      {file.path}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="p-3.5 rounded-2xl bg-secondary/40 border border-border flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs font-bold text-muted-foreground">
            <span>
              {isLoggedIn && isPaid && hasContent
                ? "يمكنك تحميل الحزمة الكاملة بجميع المجلدات والملفات كملف ZIP واحد من الأعلى."
                : isLoggedIn && !isPaid
                  ? "يرجى إتمام الدفع للتمكن من تحميل الحزمة الكاملة للملفات."
                  : "يُعرض محتوى المجلدات والملفات للاستعراض فقط — تحميل الحزمة الكاملة متاح للمستخدمين المسجلين بعد إتمام الدفع."}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuditToolkitModal;
