import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';

const MAX_BODY_LOG_LENGTH = 200;

interface HttpError {
  status?: number;
  statusCode?: number;
  message: string;
}

function isHttpError(error: any): error is HttpError {
  return (
    typeof error === 'object' &&
    error !== null &&
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    (typeof error.status === 'number' || typeof error.statusCode === 'number')
  );
}

@Injectable()
export class LoggingInterceptor<T> implements NestInterceptor<T, T> {
  private static readonly LOGGING_CONTEXT = 'HTTP_REQUEST';
  private readonly logger = new Logger(LoggingInterceptor.LOGGING_CONTEXT);

  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<T> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const { method, url, ip, body } = request;
    const now = Date.now();

    let bodyLog: string;
    if (body instanceof Buffer) {
      bodyLog = `Buffer (${body.length} bytes)`;
    } else if (body && Object.keys(body).length > 0) {
      const bodyString = JSON.stringify(body);
      bodyLog =
        bodyString.length > MAX_BODY_LOG_LENGTH
          ? `${bodyString.substring(0, MAX_BODY_LOG_LENGTH)}... (truncated)`
          : bodyString;
    } else {
      bodyLog = '{}';
    }

    this.logger.log(`[Request] ${method} ${url} - IP:${ip} - Body:${bodyLog}`);

    return next.handle().pipe(
      tap({
        next: () => {
          const delay = Date.now() - now;
          const { statusCode } = response;

          this.logger.log(
            `[Response] ${method} ${url} - Status:${statusCode} - ${delay}ms`,
          );
        },
        error: (error: unknown) => {
          const delay = Date.now() - now;

          let statusCode: number;
          let message: string;
          let stack: string | undefined;

          if (isHttpError(error)) {
            statusCode =
              error.status || error.statusCode || response.statusCode || 500;
            message = error.message;
            stack = error instanceof Error ? error.stack : undefined;
          } else if (error instanceof Error) {
            statusCode = response.statusCode || 500;
            message = error.message;
            stack = error.stack;
          } else {
            statusCode = response.statusCode || 500;
            message = `Unknown error: ${String(error)}`;
          }

          this.logger.error(
            `[Error] ${method} ${url} - Status:${statusCode} - ${delay}ms - Message:${message}`,
            stack,
          );
        },
      }),
    );
  }
}
