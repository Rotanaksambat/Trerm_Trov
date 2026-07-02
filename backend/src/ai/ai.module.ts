import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { ScraperService } from './scraper.service';

@Module({
  providers: [AiService, ScraperService],
  exports: [AiService],
})
export class AiModule {}
