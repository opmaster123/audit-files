import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CertificatesService } from './certificates.service';

@Controller('certificates')
export class CertificatesController {
  constructor(private readonly certificatesService: CertificatesService) {}

  @Post('issue')
  issueCertificate(@Body() body: Record<string, unknown>) {
    return this.certificatesService.issueCertificate(body || {});
  }

  @Get('verify/:serialCode')
  verifyCertificate(@Param('serialCode') serialCode: string) {
    return this.certificatesService.verifyCertificate(serialCode);
  }
}
