import type { INestApplication } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module.js'
import { DomainErrorFilter } from './shared/infrastructure/domain-error.filter.js'

/** Shared by main.ts and the end-to-end tests, so both run the same configuration. */
export async function createApp(logger = true): Promise<INestApplication> {
  const app = await NestFactory.create(AppModule, logger ? {} : { logger: false })
  app.setGlobalPrefix('api/v1')
  app.useGlobalFilters(new DomainErrorFilter())
  app.enableShutdownHooks()
  return app
}
