export type ErrorResult = {
  status: number;
  message: string;
};

export type ExceptionHandler = (exception: unknown) => ErrorResult | null;
