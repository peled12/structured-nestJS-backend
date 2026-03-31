import { Injectable } from '@nestjs/common';
import { LogLevel } from './log-level.enum';

@Injectable()
// talks with the console and logs based on log level
export class LoggerService {
  private level: LogLevel;

  constructor() {
    // determine the log level from the environment variables
    this.level = process.env.ENABLE_LOGGING
      ? Number(process.env.LOG_LEVEL) || LogLevel.INFO // default to info level if LOG_LEVEL is not set
      : LogLevel.NONE; // default to none level if ENABLE_LOGGING is not set or false
  }

  private shouldLog(level: LogLevel) {
    return this.level >= level;
  }

  // functions that talk to the console

  error(message: string) {
    if (this.shouldLog(LogLevel.ERROR)) {
      console.error(`[ERROR] ${message}`);
    }
  }

  warn(message: string) {
    if (this.shouldLog(LogLevel.WARN)) {
      console.warn(`[WARN] ${message}`);
    }
  }

  info(message: string) {
    if (this.shouldLog(LogLevel.INFO)) {
      console.log(`[INFO] ${message}`);
    }
  }

  debug(message: string | (() => string)) {
    if (this.shouldLog(LogLevel.DEBUG)) {
      const msg = typeof message === 'function' ? message() : message;
      console.log(`[DEBUG] ${msg}`);
    }
  }
}
