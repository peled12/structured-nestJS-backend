import { mapMongoError } from '../utils/map-mongo-error.util';
import { ExceptionHandler } from './exception-handler.type';

export const handleMongoException: ExceptionHandler = (exception) => {
  const mongoError = mapMongoError(exception);
  if (mongoError) {
    return {
      status: mongoError.status,
      message: mongoError.message,
    };
  }
  return null;
};
