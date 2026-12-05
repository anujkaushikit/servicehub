
import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import helmet from 'helmet'
import { AppModule } from './app.module.js'
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const configService = app.get(ConfigService)

  const port = configService.get<number>('app.port', 3000)
  const apiPrefix = configService.get<string>(
    'app.apiPrefix',
    'api/v1',
  )
  const frontendUrl = configService.get<string>(
    'app.frontendUrl',
    'http://localhost:5173',
  )

  app.use(helmet())

  app.setGlobalPrefix(apiPrefix)

  app.enableCors({
    origin: frontendUrl,
    credentials: true,
  })

  app.useGlobalFilters(new HttpExceptionFilter())

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
      transform: true,
    }),
  )

  await app.listen(port)

  console.log(
    `ServiceHub API running on http://localhost:${port}/${apiPrefix}`,
  )
}

await bootstrap()
