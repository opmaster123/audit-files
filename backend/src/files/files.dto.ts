import { ApiProperty, getSchemaPath } from '@nestjs/swagger';
import type {
  FileFormat,
  FileNode,
  FileTreeNode,
  FolderNode,
} from '@shared/dtos-and-types/files';

export class FileNodeDto implements FileNode {
  @ApiProperty({ enum: ['file'], example: 'file' })
  type!: 'file';

  @ApiProperty({ example: 'خطة-التدقيق.pdf' })
  name!: string;

  @ApiProperty({ example: 'خطة التدقيق' })
  title!: string;

  @ApiProperty({ example: 'التدقيق المالي/خطة-التدقيق.pdf' })
  path!: string;

  @ApiProperty({ example: 'pdf' })
  extension!: string;

  @ApiProperty({ enum: ['PDF', 'XLSX', 'DOCX', 'OTHER'], example: 'PDF' })
  format!: FileFormat;

  @ApiProperty({ example: 120400 })
  sizeBytes!: number;

  @ApiProperty({ example: '117.6 كيلوبايت' })
  fileSize!: string;

  @ApiProperty({ example: 'مستند PDF' })
  label!: string;
}

export class FolderNodeDto implements FolderNode {
  @ApiProperty({ enum: ['folder'], example: 'folder' })
  type!: 'folder';

  @ApiProperty({ example: 'التدقيق المالي' })
  name!: string;

  @ApiProperty({ example: 'التدقيق المالي' })
  path!: string;

  @ApiProperty({ example: 12 })
  totalFiles!: number;

  @ApiProperty({ example: 2 })
  totalFolders!: number;

  @ApiProperty({ example: 5242880 })
  totalSizeBytes!: number;

  @ApiProperty({ example: '5 ميجابايت' })
  totalSize!: string;

  @ApiProperty({
    type: 'array',
    items: {
      oneOf: [
        { $ref: getSchemaPath(FolderNodeDto) },
        { $ref: getSchemaPath(FileNodeDto) },
      ],
    },
  })
  children!: FileTreeNode[];
}
