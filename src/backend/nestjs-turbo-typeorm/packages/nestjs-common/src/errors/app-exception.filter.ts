import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { ErrorCode } from '../enums/error-code.enum';
import { toErrorMessage } from '../utils/to-error-message.util';

@Catch()
export class AppExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(AppExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();
    const isHttpException = exception instanceof HttpException;
    const statusCode = isHttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const body = exception instanceof HttpException ? exception.getResponse() : undefined;
    const details = typeof body === 'object' && body !== null ? body as Record<string, unknown> : {};

    if (!(exception instanceof HttpException)) {
      this.logger.error(exception);
    }

    response.status(statusCode).json({
      statusCode,
      code: typeof details.code === 'string'
        ? details.code
        : isHttpException
          ? ErrorCode.HttpError
          : ErrorCode.InternalServerError,
      message: toErrorMessage(
        typeof body === 'string' ? body : details.message,
        isHttpException ? 'Request failed' : 'Unexpected server error',
      ),
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
