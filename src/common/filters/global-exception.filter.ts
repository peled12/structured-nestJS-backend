import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { DEFAULT_ERROR_MESSAGE } from '../constants/defaults.contants';
import { ApiResponse } from '../dto/api-response';
import { ErrorResult } from '../exception-handlers/exception-handler.type';
import { exceptionHandlers } from '../exception-handlers';

// catch all types of exceptions

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly handlers = exceptionHandlers;

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const result = this.resolveException(exception);

    return response
      .status(result.status)
      .json(ApiResponse.error(result.status, result.message));
  }

  // maps exception to its soloution
  private resolveException(exception: unknown): ErrorResult {
    for (const handler of this.handlers) {
      const result = handler(exception);
      if (result) return result;
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: DEFAULT_ERROR_MESSAGE,
    };
  }
}
// NOTE: can also seperate this into filters for each kind of exception, chose to go this way,
// to keep the internal error filter, that otherwise would "eat" other filters and will need manual configuration
// to decide what filter handles what exception
