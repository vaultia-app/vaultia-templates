import { randomUUID } from 'node:crypto';
import type { Request, RequestHandler } from 'express';
import { APP_CONSTANTS } from '../constants/app.constants';
import { isValidRequestId } from '../utils/is-valid-request-id.util';

export interface RequestWithId extends Request {
  id?: string;
}

export const requestIdMiddleware: RequestHandler = (request, response, next) => {
  const incomingId = request.header(APP_CONSTANTS.REQUEST_ID_HEADER);
  const requestWithId = request as RequestWithId;
  requestWithId.id = isValidRequestId(incomingId) ? incomingId : randomUUID();
  response.setHeader(APP_CONSTANTS.REQUEST_ID_HEADER, requestWithId.id);
  next();
};
