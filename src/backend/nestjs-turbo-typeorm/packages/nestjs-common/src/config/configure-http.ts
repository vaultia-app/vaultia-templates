import { INestApplication, ValidationPipe } from '@nestjs/common';
import { APP_CONSTANTS } from '../constants/app.constants';
import { requestIdMiddleware } from '../middleware/request-id.middleware';
import { RequestLoggingInterceptor } from '../interceptors/request-logging.interceptor';

export interface HttpDefaultsOptions {
  globalPrefix?: string;
}

export function configureHttp(app: INestApplication, options: HttpDefaultsOptions = {}): void {
  app.setGlobalPrefix(options.globalPrefix ?? APP_CONSTANTS.API_PREFIX);

  app.use(requestIdMiddleware);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalInterceptors(new RequestLoggingInterceptor());
}
