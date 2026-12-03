import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import type * as express from 'express';
import type { FolderNode } from '@shared/dtos-and-types/files';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FilesService } from './files.service';
import {
  ApiDownloadFilesDoc,
  ApiFilesTags,
  ApiGetFileTreeDoc,
} from './files.swagger';

@ApiFilesTags()
@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Get('tree')
  @ApiGetFileTreeDoc()
  getTree(): FolderNode {
    return this.filesService.getTree();
  }

  @UseGuards(JwtAuthGuard)
  @Get('download')
  @ApiDownloadFilesDoc()
  async downloadAll(
    @Req() req: any,
    @Res() res: express.Response,
  ): Promise<void> {
    return this.filesService.streamZip(req.user.id, req, res);
  }
}
