import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { RequestWithId } from '../middleware/request-id.middleware';

export const RequestId = createParamDecorator((_data: unknown, context: ExecutionContext): string | undefined => {
  const request = context.switchToHttp().getRequest<RequestWithId>();
  return request.id;
});
