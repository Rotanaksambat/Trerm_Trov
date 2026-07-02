import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import * as cheerio from 'cheerio';

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  /**
   * Fetches an external product page and reduces it to plain text worth
   * feeding an LLM. We deliberately strip scripts/styles/nav chrome rather
   * than trying to parse structured data ourselves — letting the AI model
   * do the extraction is more robust across the wildly different HTML
   * every e-commerce site ships.
   */
  async fetchReadableText(url: string): Promise<string> {
    this.assertSafeUrl(url);

    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; TrovBot/1.0; +https://trov.example/bot)',
      },
      redirect: 'follow',
    }).catch((error) => {
      this.logger.warn(`Failed to fetch ${url}: ${error.message}`);
      throw new BadRequestException(
        'Could not reach that link. Check the URL and try again.',
      );
    });

    if (!response.ok) {
      throw new BadRequestException(
        `The source site responded with ${response.status}. Try a different link.`,
      );
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    $('script, style, nav, footer, header, noscript, svg').remove();

    const title = $('title').first().text().trim();
    const bodyText = $('body').text().replace(/\s+/g, ' ').trim();

    // Cap length so we don't blow the LLM context window or the token
    // budget on a single comparison.
    const MAX_CHARS = 12000;
    const truncated = bodyText.slice(0, MAX_CHARS);

    return `Page title: ${title}\n\nPage content:\n${truncated}`;
  }

  private assertSafeUrl(url: string) {
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      throw new BadRequestException('That does not look like a valid URL.');
    }
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new BadRequestException('Only http/https links are supported.');
    }
  }
}
