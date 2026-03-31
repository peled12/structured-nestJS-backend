import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { LoggerService } from './logger.service';
import { ApiResponse } from '../dto/api-response'; // assumes all responsed here are in the ApiResponse format

// NOTE: debug by running npx cross-env LOG_LEVEL=X npm run start:debug

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(private readonly logger: LoggerService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();

    // debug request (send function to avoid unecessary stringification)
    this.logger.debug(() => this.buildRequestDebugMessage(req));

    const originalJson = res.json.bind(res); // save the original res.json

    // intercept calls to res.json by overriding it
    res.json = (body: ApiResponse) => {
      // construct log message and log it based on status code
      const duration = Date.now() - start;
      const status = res.statusCode;
      const message = this.buildResponseMessage(req, status, duration);

      // debug response (send function to avoid unecessary stringification)
      this.logger.debug(() =>
        this.buildResponseDebugMessage(req, status, body),
      );

      this.customLog(message, status); // log response message based on status

      return originalJson(body); // send the response as normal
    };

    next();
  }

  // assisting functions for building log messages

  private customLog(message: string, status: number): void {
    if (status >= 500) {
      this.logger.error(message);
    } else if (status >= 400) {
      this.logger.warn(message);
    } else {
      this.logger.info(message);
    }
  }

  // send a function to the debug logger to avoid unecessary stringification
  private sendFunctionToDebug(message: string): void {
    this.logger.debug(() => message);
  }

  private getBaseRequestInfo(req: Request): string {
    return `${req.method} ${req.originalUrl}`;
  }

  private buildRequestDebugMessage(req: Request): string {
    return `REQ: ${this.getBaseRequestInfo(req)} body=${JSON.stringify(req.body)}`;
  }

  private buildResponseMessage(
    req: Request,
    status: number,
    duration: number,
  ): string {
    return `${this.getBaseRequestInfo(req)} ${status} - ${duration}ms`;
  }

  private buildResponseDebugMessage(
    req: Request,
    status: number,
    body: ApiResponse,
  ): string {
    return `RES: ${this.getBaseRequestInfo(req)} status=${status} body=${JSON.stringify(body)}`;
  }
}
