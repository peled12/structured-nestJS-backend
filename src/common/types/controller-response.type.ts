import { SuccessCode } from '../enums/success-code.enum';

export type ControllerMeta<T> = {
  message?: string;
  code?: SuccessCode;
  data?: T;
};

export type ControllerResponse<T> = T | ControllerMeta<T>;

// type guard to check if its meta response or just the data itself
export function isControllerMeta<T>(
  value: unknown,
): value is ControllerMeta<T> {
  return (
    typeof value === 'object' &&
    value !== null &&
    ('message' in value || 'code' in value || 'data' in value)
  );
}
