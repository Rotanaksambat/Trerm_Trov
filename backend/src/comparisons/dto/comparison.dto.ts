import { IsIn, IsOptional, IsString } from 'class-validator';

// Each side of a comparison is either a Trov catalog product id or an
// external URL. The service figures out which based on shape, but we ask
// the client to be explicit so the intent is unambiguous.
export class ComparisonSideDto {
  @IsIn(['catalog', 'url'])
  type: 'catalog' | 'url';

  @IsString()
  value: string; // product id, or a URL
}

export class CreateComparisonDto {
  productA: ComparisonSideDto;
  productB: ComparisonSideDto;

  @IsOptional()
  @IsIn(['en', 'km'])
  locale?: 'en' | 'km';
}
