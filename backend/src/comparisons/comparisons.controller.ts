import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ComparisonsService } from './comparisons.service';
import { CreateComparisonDto } from './dto/comparison.dto';
import { JwtAuthGuard, OptionalJwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('comparisons')
export class ComparisonsController {
  constructor(private readonly comparisonsService: ComparisonsService) {}

  // Comparisons work for guests too (no login wall on the core feature) —
  // req.user is only present if a valid token was attached.
  @UseGuards(OptionalJwtAuthGuard)
  @Post()
  create(@Body() dto: CreateComparisonDto, @Req() req: any) {
    return this.comparisonsService.create(dto, req.user?.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('history')
  history(@Req() req: any) {
    return this.comparisonsService.findHistoryForUser(req.user.userId);
  }
}
