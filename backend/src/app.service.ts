import { Injectable } from '@nestjs/common';
import type { HealthResponse } from '@shared';

@Injectable()
export class AppService {
  getHealth(): HealthResponse {
    return {
      status: 'ok',
      service: 'audit-files-backend',
      timestamp: new Date().toISOString(),
    };
  }
}
