import {
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Archiver, ZipArchive } from 'archiver';
import type * as express from 'express';
import * as fsSync from 'fs';
import * as fs from 'fs/promises';
import * as path from 'path';
import type {
  FileFormat,
  FileNode,
  FileTreeNode,
  FolderNode,
} from '@shared/dtos-and-types/files';

const IGNORED_FILES = new Set(['thumbs.db', '.ds_store', 'desktop.ini']);

const ZIP_FILENAME = 'ملفات خطى.zip';
const ZIP_FALLBACK_FILENAME = 'khutta-files.zip';

const FORMAT_DESCRIPTIONS: Record<FileFormat, string> = {
  PDF: 'مستند PDF',
  XLSX: 'جدول بيانات',
  DOCX: 'مستند وورد',
  OTHER: 'ملف وثائقي',
};

function formatArabicBytes(bytes: number): string {
  if (bytes === 0) return '0 بايت';
  const k = 1024;
  const sizes = ['بايت', 'كيلوبايت', 'ميجابايت', 'جيجابايت'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = parseFloat((bytes / Math.pow(k, i)).toFixed(1));
  return `${value} ${sizes[i]}`;
}

function getFileFormat(ext: string): FileFormat {
  const clean = ext.replace('.', '').toUpperCase();
  if (clean === 'PDF' || clean === 'XLSX' || clean === 'DOCX') {
    return clean;
  }
  return 'OTHER';
}

function formatTitleFromFilename(fileName: string): string {
  const nameWithoutExt = path.basename(fileName, path.extname(fileName));
  return nameWithoutExt.replace(/[-_]/g, ' ').trim();
}

function createEmptyRoot(name: string): FolderNode {
  return {
    type: 'folder',
    name,
    path: '',
    totalFiles: 0,
    totalFolders: 0,
    totalSizeBytes: 0,
    totalSize: formatArabicBytes(0),
    children: [],
  };
}

@Injectable()
export class FilesService implements OnModuleInit {
  private readonly logger = new Logger(FilesService.name);
  private readonly filesDir: string | null;
  private cachedTree: FolderNode;

  constructor(private readonly prisma: PrismaService) {
    this.filesDir = process.env.FILES_DIR
      ? path.resolve(process.env.FILES_DIR)
      : null;
    this.cachedTree = createEmptyRoot(
      this.filesDir ? path.basename(this.filesDir) : 'files',
    );
  }

  async onModuleInit(): Promise<void> {
    if (!this.filesDir || !fsSync.existsSync(this.filesDir)) {
      this.logger.warn(
        this.filesDir
          ? `FILES_DIR does not exist: ${this.filesDir}. Serving empty file tree.`
          : 'FILES_DIR is not set. Serving empty file tree.',
      );
      this.cachedTree = createEmptyRoot(
        this.filesDir ? path.basename(this.filesDir) : 'files',
      );
      return;
    }

    try {
      this.cachedTree = await this.scanFolder(
        this.filesDir,
        path.basename(this.filesDir),
        '',
      );
      this.logger.log(
        `Files tree cached from ${this.filesDir}: ${this.cachedTree.totalFiles} files, ${this.cachedTree.totalFolders} folders (${this.cachedTree.totalSize}).`,
      );
    } catch (err) {
      this.logger.error('Failed to scan FILES_DIR on startup', err as Error);
      this.cachedTree = createEmptyRoot(path.basename(this.filesDir));
    }
  }

  getTree(): FolderNode {
    return this.cachedTree;
  }

  async streamZip(
    userId: string,
    req: express.Request,
    res: express.Response,
  ): Promise<void> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { paid: true },
    });
    if (!user?.paid) {
      throw new ForbiddenException('يرجى إتمام الدفع للتمكن من تحميل الملفات');
    }

    if (!this.filesDir || !fsSync.existsSync(this.filesDir)) {
      throw new NotFoundException('مجلد الملفات غير متاح حالياً');
    }

    const encodedFilename = encodeURIComponent(ZIP_FILENAME);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${ZIP_FALLBACK_FILENAME}"; filename*=UTF-8''${encodedFilename}`,
    );

    const archive = new ZipArchive({
      zlib: { level: 1 },
    });

    const onClose = () => {
      if (!res.writableEnded) {
        archive.abort();
      }
    };
    req.on('close', onClose);

    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        this.logger.warn(`ZIP archive warning: ${err.message}`);
      } else {
        this.logger.error(`ZIP archive warning error: ${err.message}`);
      }
    });

    archive.on('error', (err) => {
      this.logger.error(`ZIP streaming error: ${err.message}`, err.stack);
      if (!res.headersSent) {
        res.status(500).json({
          statusCode: 500,
          message: 'تعذر إنشاء ملف الضغط',
        });
      } else {
        res.destroy(err);
      }
    });

    archive.pipe(res);

    try {
      this.appendTreeToArchive(archive, this.cachedTree, this.filesDir);
      await archive.finalize();
    } finally {
      req.off('close', onClose);
    }
  }

  private async scanFolder(
    absDir: string,
    folderName: string,
    relativePath: string,
  ): Promise<FolderNode> {
    const entries = await fs.readdir(absDir, { withFileTypes: true });
    const folders: FolderNode[] = [];
    const files: FileNode[] = [];

    let totalFiles = 0;
    let totalFolders = 0;
    let totalSizeBytes = 0;

    for (const entry of entries) {
      const lowerName = entry.name.toLowerCase();
      if (lowerName.startsWith('.') || IGNORED_FILES.has(lowerName)) {
        continue;
      }

      const entryAbsPath = path.join(absDir, entry.name);
      const entryRelPath = relativePath
        ? `${relativePath}/${entry.name}`
        : entry.name;

      if (entry.isDirectory()) {
        const subFolder = await this.scanFolder(
          entryAbsPath,
          entry.name,
          entryRelPath,
        );
        folders.push(subFolder);
        totalFiles += subFolder.totalFiles;
        totalFolders += 1 + subFolder.totalFolders;
        totalSizeBytes += subFolder.totalSizeBytes;
      } else if (entry.isFile()) {
        const stats = await fs.stat(entryAbsPath);
        const rawExt = path.extname(entry.name);
        const extension = rawExt.replace('.', '').toLowerCase();
        const format = getFileFormat(rawExt);

        files.push({
          type: 'file',
          name: entry.name,
          title: formatTitleFromFilename(entry.name),
          path: entryRelPath,
          extension,
          format,
          sizeBytes: stats.size,
          fileSize: formatArabicBytes(stats.size),
          label: FORMAT_DESCRIPTIONS[format],
        });
        totalFiles += 1;
        totalSizeBytes += stats.size;
      }
    }

    folders.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    files.sort((a, b) => a.name.localeCompare(b.name, 'ar'));

    const children: FileTreeNode[] = [...folders, ...files];

    return {
      type: 'folder',
      name: folderName,
      path: relativePath,
      totalFiles,
      totalFolders,
      totalSizeBytes,
      totalSize: formatArabicBytes(totalSizeBytes),
      children,
    };
  }

  private appendTreeToArchive(
    archive: Archiver,
    node: FolderNode,
    filesDir: string,
  ): void {
    if (node.children.length === 0 && node.path !== '') {
      archive.append('', { name: `${node.path}/` });
      return;
    }

    for (const child of node.children) {
      if (child.type === 'folder') {
        this.appendTreeToArchive(archive, child, filesDir);
      } else {
        const absPath = path.join(filesDir, ...child.path.split('/'));
        if (fsSync.existsSync(absPath)) {
          archive.file(absPath, { name: child.path });
        }
      }
    }
  }
}
