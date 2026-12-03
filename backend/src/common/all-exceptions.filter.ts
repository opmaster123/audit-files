import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF]/;

function formatEnglishLogDetail(
  exception: unknown,
  status: number,
  message: unknown,
): string {
  const raw = typeof message === 'object' ? JSON.stringify(message) : String(message ?? '');
  if (!ARABIC_CHAR_REGEX.test(raw) && raw) {
    return raw;
  }
  const errName =
    exception instanceof HttpException
      ? exception.name
      : exception instanceof Error
        ? exception.name
        : 'HttpError';
  const statusText = HttpStatus[status] || String(status);
  return `${errName} (${statusText})`;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('Exceptions');

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : null;

    let message: any = 'Internal server error';
    if (exceptionResponse) {
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null &&
        'message' in exceptionResponse
      ) {
        message = (exceptionResponse as any).message;
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    const logPrefix = `[${request.method}] ${request.originalUrl} -> HTTP ${status}`;
    const logDetail = formatEnglishLogDetail(exception, status, message);
    if (status >= 500) {
      const stack =
        exception instanceof Error && !ARABIC_CHAR_REGEX.test(exception.stack || '')
          ? exception.stack
          : '';
      this.logger.error(`${logPrefix} [ERROR]: ${logDetail}`, stack);
    } else {
      this.logger.warn(`${logPrefix} [WARN]: ${logDetail}`);
    }

    if (exceptionResponse && typeof exceptionResponse === 'object') {
      response.status(status).json(exceptionResponse);
    } else {
      response.status(status).json({
        statusCode: status,
        message,
        timestamp: new Date().toISOString(),
        path: request.url,
      });
    }
  }
}
