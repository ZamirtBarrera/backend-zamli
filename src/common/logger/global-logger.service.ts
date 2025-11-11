import { ConsoleLogger, Injectable, LogLevel } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GlobalLogger extends ConsoleLogger {
  constructor(private readonly configService: ConfigService) {
    super();
    const env = process.env.NODE_ENV ?? 'development';
    const baseLevels: LogLevel[] = ['error', 'warn', 'log'];
    const devLevels: LogLevel[] = [...baseLevels, 'debug', 'verbose'];
    this.setLogLevels(env === 'production' ? baseLevels : devLevels);
  }
}

