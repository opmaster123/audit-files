export type FileFormat = 'PDF' | 'XLSX' | 'DOCX' | 'OTHER';

export interface FileNode {
  type: 'file';
  name: string;
  title: string;
  path: string;
  extension: string;
  format: FileFormat;
  sizeBytes: number;
  fileSize: string;
  label: string;
}

export interface FolderNode {
  type: 'folder';
  name: string;
  path: string;
  totalFiles: number;
  totalFolders: number;
  totalSizeBytes: number;
  totalSize: string;
  children: FileTreeNode[];
}

export type FileTreeNode = FolderNode | FileNode;
