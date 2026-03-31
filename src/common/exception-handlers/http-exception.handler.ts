import { HttpException } from '@nestjs/common';
import { ExceptionHandler } from './exception-handler.type';
import { extractMessage } from '../utils/extract-message.util';

export const handleHttpException: ExceptionHandler = (exception) => {
  if (exception instanceof HttpException) {
    return {
      status: exception.getStatus(),
      message: extractMessage(exception.getResponse()),
    };
  }
  return null;
};
