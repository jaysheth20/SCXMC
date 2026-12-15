import { LayoutServiceData } from '@sitecore-jss/sitecore-jss-nextjs';

/**
 * Shape of Sitecore route fields consumed by the SEO metadata mapper.
 */
export interface SeoMetadataFields {
  seoTitle?: { value?: unknown };
  seoDescription?: { value?: unknown };
  noIndex?: { value?: unknown };
  Title?: { value?: unknown };
  baseMetadataTitle?: { value?: unknown };
  baseMetadataDescription?: { value?: unknown };
  [key: string]: unknown;
}

/**
 * Minimal route representation accepted by {@link mapSeoMetadata}.
 */
export interface SeoRouteLike {
  name?: string | null;
  fields?: SeoMetadataFields | Record<string, unknown> | null;
}

/**
 * Normalized SEO metadata returned for page head rendering.
 */
export interface SeoMetadata {
  title: string;
  description: string;
  noIndex: boolean;
  robotsContent: 'noindex, nofollow' | 'index, follow';
}

/**
 * Optional configuration for SEO metadata resolution.
 */
export interface SeoMetadataOptions {
  defaultTitle?: string;
}

/**
 * Result returned by {@link SeoMetadataService.fetchMetadata}.
 */
export interface SeoMetadataResult {
  metadata: SeoMetadata;
  found: boolean;
  error?: string;
}

/**
 * Minimal layout-fetching contract to keep {@link SeoMetadataService} testable without live CM/Edge calls.
 */
export interface LayoutDataFetcher {
  fetchLayoutData(
    itemPath: string,
    language?: string
  ): Promise<LayoutServiceData | null | undefined>;
}

const DEFAULT_PAGE_TITLE = 'Page';
const TITLE_FIELD_ORDER: ReadonlyArray<keyof SeoMetadataFields> = [
  'seoTitle',
  'Title',
  'baseMetadataTitle',
];
const DESCRIPTION_FIELD_ORDER: ReadonlyArray<keyof SeoMetadataFields> = [
  'seoDescription',
  'baseMetadataDescription',
];

function toTrimmedString(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function readFieldValue(fields: Record<string, unknown> | null | undefined, key: string): unknown {
  if (!fields || typeof fields !== 'object') {
    return undefined;
  }

  const candidate = fields[key];
  if (!candidate || typeof candidate !== 'object' || !('value' in candidate)) {
    return undefined;
  }

  return (candidate as { value?: unknown }).value;
}

function firstNonEmptyText(
  fields: Record<string, unknown> | null | undefined,
  keys: ReadonlyArray<keyof SeoMetadataFields>
): string | undefined {
  for (const key of keys) {
    const text = toTrimmedString(readFieldValue(fields, String(key)));
    if (text) {
      return text;
    }
  }

  return undefined;
}

function parseBooleanField(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'number') {
    return value === 1;
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    return normalized === '1' || normalized === 'true';
  }

  return false;
}

function sanitizeErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return 'Failed to retrieve page SEO metadata.';
}

/**
 * Maps a Sitecore route (or null/undefined route) into normalized SEO metadata with safe fallbacks.
 */
export function mapSeoMetadata(
  route: SeoRouteLike | null | undefined,
  options?: SeoMetadataOptions
): SeoMetadata {
  const defaultTitle = toTrimmedString(options?.defaultTitle) ?? DEFAULT_PAGE_TITLE;
  const fields = route?.fields ?? undefined;

  const title =
    firstNonEmptyText(fields, TITLE_FIELD_ORDER) ?? toTrimmedString(route?.name) ?? defaultTitle;
  const description = firstNonEmptyText(fields, DESCRIPTION_FIELD_ORDER) ?? '';
  const noIndex = parseBooleanField(readFieldValue(fields, 'noIndex'));

  return {
    title,
    description,
    noIndex,
    robotsContent: noIndex ? 'noindex, nofollow' : 'index, follow',
  };
}

/**
 * Typed service for resolving SEO metadata from Sitecore Layout Service data or a layout fetcher.
 */
export class SeoMetadataService {
  constructor(private readonly layoutFetcher?: LayoutDataFetcher) {}

  /**
   * Resolves SEO metadata from an already-fetched {@link LayoutServiceData} payload.
   */
  getMetadata(
    layoutData: LayoutServiceData | null | undefined,
    options?: SeoMetadataOptions
  ): SeoMetadata {
    return this.getMetadataFromRoute(layoutData?.sitecore?.route, options);
  }

  /**
   * Resolves SEO metadata directly from a route object.
   */
  getMetadataFromRoute(
    route: SeoRouteLike | null | undefined,
    options?: SeoMetadataOptions
  ): SeoMetadata {
    return mapSeoMetadata(route, options);
  }

  /**
   * Fetches layout data for a path via the injected {@link LayoutDataFetcher} and maps SEO metadata safely.
   */
  async fetchMetadata(
    itemPath: string,
    language?: string,
    options?: SeoMetadataOptions
  ): Promise<SeoMetadataResult> {
    if (!this.layoutFetcher) {
      return {
        metadata: mapSeoMetadata(null, options),
        found: false,
        error: 'LayoutDataFetcher is not configured.',
      };
    }

    try {
      const layoutData = await this.layoutFetcher.fetchLayoutData(itemPath, language);
      const route = layoutData?.sitecore?.route ?? null;

      return {
        metadata: mapSeoMetadata(route, options),
        found: route !== null,
      };
    } catch (error) {
      return {
        metadata: mapSeoMetadata(null, options),
        found: false,
        error: sanitizeErrorMessage(error),
      };
    }
  }
}

/**
 * Default stateless {@link SeoMetadataService} instance for layout rendering.
 */
export const seoMetadataService = new SeoMetadataService();
