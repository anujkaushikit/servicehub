
import { Global, Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import {
  JwtModule,
  type JwtSignOptions,
} from '@nestjs/jwt'

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>(
          'jwt.accessSecret',
        ),
        signOptions: {
          expiresIn: configService.get<string>(
            'jwt.accessExpiresIn',
            '15m',
          ) as JwtSignOptions['expiresIn'],
        },
      }),
    }),
  ],
  exports: [JwtModule],
})
export class ServiceHubJwtModule {}
