import { ErrorCode } from '../enums/error-code.enum';
import { SuccessCode } from '../enums/success-code.enum';

export const SuccessHttpCodes: Record<number, SuccessCode> = {
  201: SuccessCode.CREATED,
};

export const ErrorHttpCodes: Record<number, ErrorCode> = {
  400: ErrorCode.BAD_INPUT,
  409: ErrorCode.RESOURCE_CONFLICT,
  500: ErrorCode.GENERIC_ERROR,
};
