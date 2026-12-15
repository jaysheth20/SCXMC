import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { LayoutServiceData } from '@sitecore-jss/sitecore-jss-nextjs';
import {
  LayoutDataFetcher,
  SeoMetadataService,
  mapSeoMetadata,
  seoMetadataService,
} from './seo-metadata';

function createLayoutData(route: LayoutServiceData['sitecore']['route']): LayoutServiceData {
  return {
    sitecore: {
      context: {
        pageEditing: false,
      },
      route,
    },
  };
}

describe('mapSeoMetadata', () => {
  it('maps populated _SeoMetadata fields and trims whitespace', () => {
    const result = mapSeoMetadata({
      name: 'Home',
      fields: {
        seoTitle: { value: '  Custom SEO Title  ' },
        seoDescription: { value: '  Concise meta description.  ' },
        noIndex: { value: true },
        Title: { value: 'Fallback Title' },
      },
    });

    assert.deepEqual(result, {
      title: 'Custom SEO Title',
      description: 'Concise meta description.',
      noIndex: true,
      robotsContent: 'noindex, nofollow',
    });
  });

  it('falls back to Title, baseMetadataTitle, route name, and defaultTitle when seoTitle is empty', () => {
    const withPageTitle = mapSeoMetadata({
      name: 'services',
      fields: {
        seoTitle: { value: '   ' },
        Title: { value: 'Services Page' },
        baseMetadataTitle: { value: 'Base Meta Title' },
        baseMetadataDescription: { value: 'Base Meta Description' },
      },
    });

    assert.deepEqual(withPageTitle, {
      title: 'Services Page',
      description: 'Base Meta Description',
      noIndex: false,
      robotsContent: 'index, follow',
    });

    const withRouteName = mapSeoMetadata({
      name: 'About Us',
      fields: {
        seoTitle: { value: '' },
        Title: { value: '' },
      },
    });

    assert.equal(withRouteName.title, 'About Us');
    assert.equal(withRouteName.description, '');
  });

  it('handles null, undefined, and missing fields safely without throwing', () => {
    assert.deepEqual(mapSeoMetadata(null), {
      title: 'Page',
      description: '',
      noIndex: false,
      robotsContent: 'index, follow',
    });

    assert.deepEqual(mapSeoMetadata(undefined, { defaultTitle: 'SitecoreXMC' }), {
      title: 'SitecoreXMC',
      description: '',
      noIndex: false,
      robotsContent: 'index, follow',
    });

    assert.deepEqual(mapSeoMetadata({ name: null, fields: null }), {
      title: 'Page',
      description: '',
      noIndex: false,
      robotsContent: 'index, follow',
    });
  });

  it('coerces Sitecore checkbox representations for noIndex accurately', () => {
    assert.equal(mapSeoMetadata({ fields: { noIndex: { value: '1' } } }).noIndex, true);
    assert.equal(mapSeoMetadata({ fields: { noIndex: { value: 1 } } }).noIndex, true);
    assert.equal(mapSeoMetadata({ fields: { noIndex: { value: 'TRUE' } } }).noIndex, true);
    assert.equal(mapSeoMetadata({ fields: { noIndex: { value: '0' } } }).noIndex, false);
    assert.equal(mapSeoMetadata({ fields: { noIndex: { value: 0 } } }).noIndex, false);
    assert.equal(mapSeoMetadata({ fields: { noIndex: { value: '' } } }).noIndex, false);
  });
});

describe('SeoMetadataService', () => {
  it('extracts metadata from LayoutServiceData and handles null layoutData', () => {
    const populated = createLayoutData({
      name: 'Home',
      placeholders: {},
      fields: {
        seoTitle: { value: 'Home SEO' },
        seoDescription: { value: 'Welcome home' },
        noIndex: { value: '0' },
      },
    });

    assert.deepEqual(seoMetadataService.getMetadata(populated), {
      title: 'Home SEO',
      description: 'Welcome home',
      noIndex: false,
      robotsContent: 'index, follow',
    });

    assert.deepEqual(seoMetadataService.getMetadata(null), {
      title: 'Page',
      description: '',
      noIndex: false,
      robotsContent: 'index, follow',
    });
  });

  it('fetches metadata cleanly for valid, missing, and failing layout service responses', async () => {
    const validFetcher: LayoutDataFetcher = {
      async fetchLayoutData() {
        return createLayoutData({
          name: 'Landing',
          placeholders: {},
          fields: {
            seoTitle: { value: 'Landing SEO' },
            seoDescription: { value: 'Landing description' },
            noIndex: { value: '1' },
          },
        });
      },
    };
    const validService = new SeoMetadataService(validFetcher);
    const validResult = await validService.fetchMetadata('/landing', 'en');

    assert.equal(validResult.found, true);
    assert.equal(validResult.error, undefined);
    assert.deepEqual(validResult.metadata, {
      title: 'Landing SEO',
      description: 'Landing description',
      noIndex: true,
      robotsContent: 'noindex, nofollow',
    });

    const missingFetcher: LayoutDataFetcher = {
      async fetchLayoutData() {
        return createLayoutData(null);
      },
    };
    const missingService = new SeoMetadataService(missingFetcher);
    const missingResult = await missingService.fetchMetadata('/missing', 'en', {
      defaultTitle: 'Fallback Page',
    });

    assert.equal(missingResult.found, false);
    assert.equal(missingResult.error, undefined);
    assert.deepEqual(missingResult.metadata, {
      title: 'Fallback Page',
      description: '',
      noIndex: false,
      robotsContent: 'index, follow',
    });

    const failingFetcher: LayoutDataFetcher = {
      async fetchLayoutData() {
        throw new Error('Request timed out');
      },
    };
    const failingService = new SeoMetadataService(failingFetcher);
    const failingResult = await failingService.fetchMetadata('/error', 'en');

    assert.equal(failingResult.found, false);
    assert.equal(failingResult.error, 'Request timed out');
    assert.deepEqual(failingResult.metadata, {
      title: 'Page',
      description: '',
      noIndex: false,
      robotsContent: 'index, follow',
    });

    const unconfiguredResult = await seoMetadataService.fetchMetadata('/any', 'en');
    assert.equal(unconfiguredResult.found, false);
    assert.equal(unconfiguredResult.error, 'LayoutDataFetcher is not configured.');
  });
});
