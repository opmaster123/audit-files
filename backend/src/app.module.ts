import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { existsSync } from 'fs';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CertificatesController } from './certificates/certificates.controller';
import { CertificatesService } from './certificates/certificates.service';

const candidates = [
  join(process.cwd(), 'frontend', 'dist'),
  join(process.cwd(), 'dist'),
  join(__dirname, '..', '..', 'frontend', 'dist'),
  join(__dirname, '..', '..', '..', '..', 'frontend', 'dist'),
];
const clientPath = candidates.find((p) => existsSync(p));

const staticServeModule = clientPath
  ? [
      ServeStaticModule.forRoot({
        rootPath: clientPath,
        exclude: ['/api{/*path}'],
      }),
    ]
  : [];

@Module({
  imports: [...staticServeModule],
  controllers: [AppController, CertificatesController],
  providers: [AppService, CertificatesService],
})
export class AppModule {}
