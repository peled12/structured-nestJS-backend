import {
  ErrorHttpCodes,
  SuccessHttpCodes,
} from '../constants/api-http-codes.constants';

// response structure for api responses
export class ApiResponse<T = unknown> {
  constructor(
    public success: boolean,
    public code: string,
    public message: string,
    public data?: T, // data type is defaulted to unknown, but can be set when creating the response
  ) {}

  // construct successful response
  static success<T>(status: number, message: string, data?: T) {
    return new ApiResponse(true, SuccessHttpCodes[status], message, data);
  }

  // construct error response
  static error<T>(status: number, message: string, data?: T) {
    return new ApiResponse(false, ErrorHttpCodes[status], message, data); // maps status to error code
  }
}
