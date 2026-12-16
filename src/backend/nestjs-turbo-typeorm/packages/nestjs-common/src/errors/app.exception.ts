import { HttpException } from '@nestjs/common';
import { ErrorCode } from '../enums/error-code.enum';

export class AppException extends HttpException {
  constructor(
    readonly code: ErrorCode | (string & {}),
    message: string,
    statusCode: number,
  ) {
    super({ code, message }, statusCode);
  }
}
