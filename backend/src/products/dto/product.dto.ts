import { Type } from 'class-transformer';
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Min,
  ValidateNested,
} from 'class-validator';

class ProductSpecEntryDto {
  @IsString()
  key: string;

  @IsString()
  labelEn: string;

  @IsString()
  labelKm: string;

  @IsString()
  value: string;
}

export class CreateProductDto {
  @IsString()
  nameEn: string;

  @IsString()
  nameKm: string;

  @IsOptional()
  @IsString()
  brand?: string;

  @IsString()
  category: string;

  @IsOptional()
  @IsString()
  descriptionEn?: string;

  @IsOptional()
  @IsString()
  descriptionKm?: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductSpecEntryDto)
  specs?: ProductSpecEntryDto[];
}

export class QueryProductsDto {
  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  search?: string;
}
