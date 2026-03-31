import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { ApiResponse } from '../dto/api-response';
import { DEFAULT_SUCCESS_MESSAGE } from '../constants/defaults.contants';
import {
  ControllerResponse,
  isControllerMeta,
} from '../types/controller-response.type';

@Injectable()
export class SuccessInterceptor<T> implements NestInterceptor<
  ControllerResponse<T>,
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<ControllerResponse<T>>,
  ): Observable<ApiResponse<T>> {
    const response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map((resBody) => {
        const statusCode = response.statusCode;

        // if the response in meta format, return like this
        if (isControllerMeta<T>(resBody)) {
          return ApiResponse.success(
            statusCode,
            resBody.message ?? DEFAULT_SUCCESS_MESSAGE,
            resBody.data,
          );
        }

        // if the response is just the data, return like this
        return ApiResponse.success(
          statusCode,
          DEFAULT_SUCCESS_MESSAGE,
          resBody,
        );
      }),
    );
  }
}
