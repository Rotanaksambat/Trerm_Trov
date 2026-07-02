import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AiService, ExtractedProduct } from '../ai/ai.service';
import { ProductsService } from '../products/products.service';
import { Comparison } from './comparison.entity';
import { ComparisonSideDto, CreateComparisonDto } from './dto/comparison.dto';

@Injectable()
export class ComparisonsService {
  constructor(
    @InjectRepository(Comparison)
    private readonly comparisonsRepo: Repository<Comparison>,
    private readonly aiService: AiService,
    private readonly productsService: ProductsService,
  ) {}

  async create(dto: CreateComparisonDto, userId?: string) {
    const locale = dto.locale ?? 'en';

    const [productA, productB] = await Promise.all([
      this.resolveSide(dto.productA),
      this.resolveSide(dto.productB),
    ]);

    const result = await this.aiService.compare(productA, productB, locale);

    const saved = await this.comparisonsRepo.save(
      this.comparisonsRepo.create({
        sourceA: dto.productA.value,
        sourceB: dto.productB.value,
        result: result as unknown as Record<string, unknown>,
        locale,
        user: userId ? ({ id: userId } as any) : null,
      }),
    );

    return { id: saved.id, ...result };
  }

  async findHistoryForUser(userId: string) {
    return this.comparisonsRepo.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
      take: 20,
    });
  }

  private async resolveSide(side: ComparisonSideDto): Promise<ExtractedProduct> {
    if (side.type === 'catalog') {
      const product = await this.productsService.findOne(side.value);
      return this.aiService.extractFromCatalog(product);
    }
    return this.aiService.extractFromUrl(side.value);
  }
}
