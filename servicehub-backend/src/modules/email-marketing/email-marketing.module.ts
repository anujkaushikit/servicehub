import { Module } from '@nestjs/common';
import { EmailMarketingController } from './email-marketing.controller.js';
import { EmailMarketingService } from './email-marketing.service.js';

@Module({
  controllers: [EmailMarketingController],
  providers: [EmailMarketingService]
})
export class EmailMarketingModule {}
