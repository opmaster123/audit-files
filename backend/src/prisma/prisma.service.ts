import 'dotenv/config';
import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { ulid } from 'ulid';

function formatDatabaseUrl(url: string | undefined): string | undefined {
  if (!url) return url;
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.password) {
      const decodedPassword = decodeURIComponent(parsedUrl.password);
      parsedUrl.password = encodeURIComponent(decodedPassword);
    }
    return parsedUrl.toString();
  } catch {
    return url;
  }
}

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private prisma: any;
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    const databaseUrl = formatDatabaseUrl(process.env.DATABASE_URL);
    super({
      adapter: new PrismaPg({ connectionString: databaseUrl }),
    });

    // Extended client that automatically generates ULID primary keys
    this.prisma = this.$extends({
      query: {
        $allModels: {
          async create({ args, query }: any) {
            if (args.data && !args.data.id) {
              args.data.id = ulid();
            }
            return query(args);
          },
          async createMany({ args, query }: any) {
            if (Array.isArray(args.data)) {
              for (const item of args.data) {
                if (item && !(item as any).id) {
                  (item as any).id = ulid();
                }
              }
            }
            return query(args);
          },
        },
      },
    });

    // Route database queries to the extended client, and lifecycle methods to the base client
    return new Proxy(this, {
      get(target, prop, receiver) {
        const lifecycleMethods = [
          'onModuleInit',
          'onModuleDestroy',
          '$connect',
          '$disconnect',
        ];
        if (lifecycleMethods.includes(prop as string)) {
          return Reflect.get(target, prop, receiver);
        }
        return Reflect.get(target.prisma, prop);
      },
    }) as unknown as PrismaService;
  }

  async onModuleInit() {
    await this.prisma.$connect();
    this.logger.log('Database connected successfully via PrismaPg adapter.');
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }
}
