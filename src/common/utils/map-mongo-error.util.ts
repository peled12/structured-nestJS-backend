import { HttpStatus } from '@nestjs/common';
import {
  MongoErrorCode,
  MongoErrorHttpStatus,
} from '../constants/mongo.constants';

interface MongoErrorMap {
  status: HttpStatus;
  message: string;
}

// maps mongo errors to http status and message
export function mapMongoError(exception: any): MongoErrorMap | null {
  if (!exception?.code || !(exception.code in MongoErrorCode)) {
    return null;
  }

  const status = MongoErrorHttpStatus[exception.code];

  switch (exception.code) {
    case MongoErrorCode.DUPLICATE_KEY: {
      const [field] = Object.keys(exception.keyValue || {});
      return {
        status,
        message: field ? `${field} already exists` : 'Duplicate key error',
      };
    }
    default:
      return null;
  }
}
