import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { existsSync } from 'fs';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { FilesModule } from './files/files.module';
import { HttpLoggerMiddleware } from './common/http-logger.middleware';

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
        exclude: ['/api{/*path}', '/docs{/*path}'],
      }),
    ]
  : [];

@Module({
  imports: [...staticServeModule, PrismaModule, AuthModule, FilesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(HttpLoggerMiddleware).forRoutes('*');
  }
}
