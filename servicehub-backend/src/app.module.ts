
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import configuration from './core/config/configuration.js'
import { validationSchema } from './core/config/validation.js'

import { MiddlewareConsumer, NestModule,RequestMethod } from '@nestjs/common'
import { RequestLoggerMiddleware } from './common/middleware/request-logger.middleware.js'

import { DatabaseModule } from './core/database/database.module.js'
import { HealthModule } from './health/health.module.js';  

import { ServiceHubJwtModule } from './core/security/jwt.module.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [configuration],
      validationSchema,
    }),
    DatabaseModule,
    HealthModule,
    ServiceHubJwtModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
 configure(consumer: MiddlewareConsumer): void {
  consumer
    .apply(RequestLoggerMiddleware)
    .forRoutes({
      path: '{*path}',
      method: RequestMethod.ALL,
    })
}
}