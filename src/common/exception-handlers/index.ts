import { handleHttpException } from './http-exception.handler';
import { handleMongoException } from './mongo-exception.handler';

export const exceptionHandlers = [handleHttpException, handleMongoException];

// NOTE: to add an exception kind, just add its handler in this folder
