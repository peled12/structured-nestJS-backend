// map mongo erro codes to http status

export enum MongoErrorCode {
  DUPLICATE_KEY = 11000,
}

export const MongoErrorHttpStatus: Record<MongoErrorCode, number> = {
  [MongoErrorCode.DUPLICATE_KEY]: 409,
};
