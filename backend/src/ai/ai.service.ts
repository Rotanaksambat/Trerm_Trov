import { Injectable, Logger } from '@nestjs/common';
import Anthropic from '@anthropic-ai/sdk';
import { ScraperService } from './scraper.service';
import {
  EXTRACTION_SYSTEM_PROMPT,
  VERDICT_SYSTEM_PROMPT,
  buildExtractionUserPrompt,
  buildVerdictUserPrompt,
} from './prompts/compare.prompt';
import { ProductSpecEntry } from '../products/product.entity';

export interface ExtractedProduct {
  name: string;
  brand: string | null;
  category: string;
  price: number | null;
  currency: string;
  rating: number | null;
  reviewCount: number | null;
  specs: ProductSpecEntry[];
  summary: string;
}

export interface ScoreBreakdown {
  priceValue: number; // 0-100, higher = better value for money
  featureCoverage: number; // 0-100, how many meaningful specs were found
  reviewSentiment: number; // 0-100, derived from rating/reviewCount
}

export interface ComparisonResult {
  productA: ExtractedProduct;
  productB: ExtractedProduct;
  scoreA: number;
  scoreB: number;
  breakdownA: ScoreBreakdown;
  breakdownB: ScoreBreakdown;
  winner: 'A' | 'B';
  verdict: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly client: Anthropic;
  private readonly model: string;

  constructor(private readonly scraperService: ScraperService) {
    this.client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    this.model = process.env.AI_MODEL ?? 'claude-sonnet-4-6';
  }

  /** Turn a pasted URL into a structured product record via the LLM. */
  async extractFromUrl(url: string): Promise<ExtractedProduct> {
    const rawText = await this.scraperService.fetchReadableText(url);
    return this.extractFromText(rawText);
  }

  /** Turn already-known catalog data into the same structured shape,
   *  skipping the LLM call entirely — catalog products are already clean. */
  extractFromCatalog(product: {
    nameEn: string;
    brand: string | null;
    category: string;
    price: number;
    currency: string;
    rating: number;
    reviewCount: number;
    specs: ProductSpecEntry[];
    descriptionEn: string | null;
  }): ExtractedProduct {
    return {
      name: product.nameEn,
      brand: product.brand,
      category: product.category,
      price: Number(product.price),
      currency: product.currency,
      rating: product.rating,
      reviewCount: product.reviewCount,
      specs: product.specs,
      summary: product.descriptionEn ?? product.nameEn,
    };
  }

  private async extractFromText(rawText: string): Promise<ExtractedProduct> {
    const message = await this.client.messages.create({
      model: this.model,
      max_tokens: 1000,
      system: EXTRACTION_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: buildExtractionUserPrompt(rawText) }],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('AI extraction returned no text content.');
    }

    try {
      return JSON.parse(textBlock.text) as ExtractedProduct;
    } catch (error) {
      this.logger.error(`Failed to parse extraction JSON: ${textBlock.text}`);
      throw new Error('AI extraction returned malformed data.');
    }
  }

  /**
   * Deterministic, auditable scoring — deliberately kept separate from the
   * LLM call so the numbers behind a recommendation can be inspected and
   * defended, not just trusted because "the AI said so".
   */
  private scoreProduct(
    product: ExtractedProduct,
    opponent: ExtractedProduct,
  ): { score: number; breakdown: ScoreBreakdown } {
    const priceValue = this.scorePriceValue(product.price, opponent.price);
    const featureCoverage = this.scoreFeatureCoverage(product.specs);
    const reviewSentiment = this.scoreReviewSentiment(
      product.rating,
      product.reviewCount,
    );

    const breakdown: ScoreBreakdown = { priceValue, featureCoverage, reviewSentiment };
    // Weighted: price matters most for a "which should I buy" decision,
    // then how well-documented/feature-rich the listing is, then reviews.
    const score = Math.round(
      priceValue * 0.4 + featureCoverage * 0.3 + reviewSentiment * 0.3,
    );

    return { score, breakdown };
  }

  private scorePriceValue(price: number | null, opponentPrice: number | null): number {
    if (price == null) return 50; // unknown price — neutral score
    if (opponentPrice == null) return 70;
    if (price === opponentPrice) return 60;
    // Cheaper product scores higher, scaled by how much cheaper it is.
    const cheaper = Math.min(price, opponentPrice);
    const pricier = Math.max(price, opponentPrice);
    const gapRatio = (pricier - cheaper) / pricier; // 0..1
    const isThisTheCheaperOne = price === cheaper;
    return isThisTheCheaperOne
      ? Math.round(60 + gapRatio * 40)
      : Math.round(60 - gapRatio * 40);
  }

  private scoreFeatureCoverage(specs: ProductSpecEntry[]): number {
    const count = specs?.length ?? 0;
    // 8+ meaningful specs = full marks; scales linearly below that.
    return Math.min(100, Math.round((count / 8) * 100));
  }

  private scoreReviewSentiment(rating: number | null, reviewCount: number | null): number {
    if (rating == null) return 50;
    const ratingScore = (rating / 5) * 100;
    // A high rating with few reviews is less trustworthy — dampen it.
    const confidence = Math.min(1, (reviewCount ?? 0) / 50);
    return Math.round(ratingScore * (0.5 + confidence * 0.5));
  }

  private async generateVerdict(
    productA: ExtractedProduct,
    productB: ExtractedProduct,
    scoreA: number,
    scoreB: number,
    breakdownA: ScoreBreakdown,
    breakdownB: ScoreBreakdown,
    locale: 'en' | 'km',
  ): Promise<string> {
    const message = await this.client.messages.create({
      model: this.model,
      max_tokens: 500,
      system: VERDICT_SYSTEM_PROMPT(locale),
      messages: [
        {
          role: 'user',
          content: buildVerdictUserPrompt({
            productA,
            productB,
            scoreA,
            scoreB,
            breakdown: { A: breakdownA, B: breakdownB },
          }),
        },
      ],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
    return textBlock && textBlock.type === 'text'
      ? textBlock.text
      : 'The AI could not generate a verdict for this comparison.';
  }

  async compare(
    productA: ExtractedProduct,
    productB: ExtractedProduct,
    locale: 'en' | 'km' = 'en',
  ): Promise<ComparisonResult> {
    const { score: scoreA, breakdown: breakdownA } = this.scoreProduct(productA, productB);
    const { score: scoreB, breakdown: breakdownB } = this.scoreProduct(productB, productA);

    const verdict = await this.generateVerdict(
      productA,
      productB,
      scoreA,
      scoreB,
      breakdownA,
      breakdownB,
      locale,
    );

    return {
      productA,
      productB,
      scoreA,
      scoreB,
      breakdownA,
      breakdownB,
      winner: scoreA >= scoreB ? 'A' : 'B',
      verdict,
    };
  }
}
