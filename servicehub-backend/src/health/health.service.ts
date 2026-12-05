
import { Injectable } from '@nestjs/common'
import { PrismaService } from '../core/database/prisma.service.js'

@Injectable()
export class HealthService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async check() {
    let databaseStatus = 'connected'

    try {
      await this.prisma.$queryRaw`SELECT 1`
    } catch {
      databaseStatus = 'disconnected'
    }

    return {
      success: databaseStatus === 'connected',
      service: 'ServiceHub API',
      status:
        databaseStatus === 'connected'
          ? 'healthy'
          : 'degraded',
      database: databaseStatus,
      timestamp: new Date().toISOString(),
    }
  }
}
