import { applyDecorators } from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiExtraModels,
  ApiOperation,
  ApiProduces,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FileNodeDto, FolderNodeDto } from './files.dto';

export const ApiFilesTags = () => ApiTags('Files');

export const ApiGetFileTreeDoc = () =>
  applyDecorators(
    ApiExtraModels(FolderNodeDto, FileNodeDto),
    ApiOperation({
      summary: 'Get full nested folder and file tree (cached in memory)',
    }),
    ApiResponse({
      status: 200,
      description: 'Returns the full folder hierarchy from memory.',
      type: FolderNodeDto,
    }),
  );

export const ApiDownloadFilesDoc = () =>
  applyDecorators(
    ApiCookieAuth(),
    ApiOperation({
      summary: 'Download the entire files directory as a ZIP archive',
    }),
    ApiProduces('application/zip'),
    ApiResponse({
      status: 200,
      description: 'Streams the full folder tree as ملفات خطى.zip.',
    }),
    ApiResponse({ status: 401, description: 'Unauthorized.' }),
    ApiResponse({
      status: 403,
      description: 'Payment required to download files.',
    }),
    ApiResponse({ status: 404, description: 'Files directory not available.' }),
  );
