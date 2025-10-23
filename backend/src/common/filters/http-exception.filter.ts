// src/common/filters/http-exception.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

interface ExceptionResponse {
  message: string | string[];
  statusCode: number;
  error: string;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const errorResponse = {
      timestamp: new Date().toISOString(),
      path: request.url,
      message: this.getErrorMessage(exception, status),
      statusCode: status,
    };

    response.status(status).json(errorResponse);
  }

  private getErrorMessage(
    exception: unknown,
    status: HttpStatus,
  ): string | string[] {
    if (exception instanceof HttpException) {
      const response = exception.getResponse();
      if (
        typeof response === 'object' &&
        response !== null &&
        'message' in response
      ) {
        const responseData = response as ExceptionResponse;
        return responseData.message;
      }
      return exception.message;
    }

    if (exception instanceof Error) {
      if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
        console.error('Internal Server Error:', exception);
        return 'Internal server error. Please try again later.';
      }
      return exception.message;
    }

    return 'An unexpected error occurred. Please try again.';
  }
}
