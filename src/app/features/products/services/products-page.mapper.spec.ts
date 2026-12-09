import type { FileObject } from '../../../core/http/api.model';
import type { ProductsPageDto } from '../models/products-page.api';
import {
  mapProductsPage,
  toProductsPageFeatureWrite,
  toProductsPageSectorWrite,
} from './products-page.mapper';

function file(uuid: string, url: string): FileObject {
  return {
    uuid,
    name: 'icon',
    file_name: 'icon.png',
    mime_type: 'image/png',
    size: 10,
    url,
    download_url: url,
    created_at: '2026-01-01T00:00:00.000000Z',
  };
}

const PAGE: ProductsPageDto = {
  sections: {
    why_visible: true,
    sectors_visible: false,
    products_visible: true,
  },
  features: [
    {
      id: 3,
      title: { ar: 'عنوان', en: 'Title' },
      description: { ar: 'وصف', en: 'Body' },
      icon: file('icon-1', 'https://example.test/icon.png'),
    },
  ],
  sectors: [
    {
      id: 9,
      image: {
        ar: file('sec-ar', 'https://example.test/ar.png'),
        en: null,
      },
    },
  ],
};

describe('products-page.mapper', () => {
  it('maps section flags, features, and localized sector images', () => {
    const content = mapProductsPage(PAGE);
    expect(content.featuresEnabled).toBe(true);
    expect(content.sectorsEnabled).toBe(false);
    expect(content.productsVisible).toBe(true);
    expect(content.features).toHaveLength(1);
    expect(content.features[0]).toMatchObject({
      id: '3',
      title: { ar: 'عنوان', en: 'Title' },
      body: { ar: 'وصف', en: 'Body' },
      image: {
        ar: {
          imageUuid: 'icon-1',
          imageUrl: 'https://example.test/icon.png',
        },
        en: {
          imageUuid: null,
          imageUrl: '',
        },
      },
    });
    expect(content.sectors[0]?.id).toBe('9');
    expect(content.sectors[0]?.image.ar.imageUuid).toBe('sec-ar');
    expect(content.sectors[0]?.image.en.imageUuid ?? null).toBeNull();
  });

  it('tolerates missing feature/sector arrays', () => {
    const content = mapProductsPage({
      sections: {
        why_visible: false,
        sectors_visible: false,
        products_visible: false,
      },
      features: undefined as unknown as ProductsPageDto['features'],
      sectors: undefined as unknown as ProductsPageDto['sectors'],
    });
    expect(content.features).toEqual([]);
    expect(content.sectors).toEqual([]);
    expect(content.featuresEnabled).toBe(false);
  });

  it('maps localized feature icons independently for Arabic and English', () => {
    const content = mapProductsPage({
      ...PAGE,
      features: [
        {
          id: 4,
          title: { ar: 'ميزة', en: 'Feature' },
          description: { ar: 'وصف', en: 'Desc' },
          icon: {
            ar: file('icon-ar', 'https://example.test/ar-icon.png'),
            en: file('icon-en', 'https://example.test/en-icon.png'),
          },
        },
      ],
    });
    expect(content.features[0]?.image.ar.imageUuid).toBe('icon-ar');
    expect(content.features[0]?.image.ar.imageUrl).toBe('https://example.test/ar-icon.png');
    expect(content.features[0]?.image.en.imageUuid).toBe('icon-en');
    expect(content.features[0]?.image.en.imageUrl).toBe('https://example.test/en-icon.png');
  });

  it('builds feature write DTOs as a single icon UUID and clears icon when both slots are empty', () => {
    const content = mapProductsPage(PAGE);
    const feature = content.features[0]!;
    expect(toProductsPageFeatureWrite(feature)).toEqual({
      title: { ar: 'عنوان', en: 'Title' },
      description: { ar: 'وصف', en: 'Body' },
      icon: 'icon-1',
    });
    expect(
      toProductsPageFeatureWrite({
        ...feature,
        image: {
          ar: { imageName: '', imageUrl: '', imageUuid: null },
          en: { imageName: 'en.png', imageUrl: 'https://example.test/en.png', imageUuid: 'en-1' },
        },
        title: { ar: '  أ  ', en: '  B  ' },
        body: { ar: '  ج  ', en: '  D  ' },
      }),
    ).toEqual({
      title: { ar: 'أ', en: 'B' },
      description: { ar: 'ج', en: 'D' },
      icon: 'en-1',
    });
    expect(
      toProductsPageFeatureWrite(
        {
          ...feature,
          image: {
            ar: { imageName: 'ar.png', imageUrl: 'https://example.test/ar.png', imageUuid: 'ar-1' },
            en: { imageName: 'en.png', imageUrl: 'https://example.test/en.png', imageUuid: 'en-1' },
          },
        },
        'en',
      ),
    ).toEqual({
      title: { ar: 'عنوان', en: 'Title' },
      description: { ar: 'وصف', en: 'Body' },
      icon: 'en-1',
    });
    expect(
      toProductsPageFeatureWrite({
        ...feature,
        image: {
          ar: { imageName: '', imageUrl: '', imageUuid: null },
          en: { imageName: '', imageUrl: '', imageUuid: null },
        },
      }),
    ).toEqual({
      title: { ar: 'عنوان', en: 'Title' },
      description: { ar: 'وصف', en: 'Body' },
      icon: null,
    });
    expect(
      toProductsPageFeatureWrite({
        ...feature,
        image: {
          ar: { imageName: 'kept.png', imageUrl: 'https://example.test/kept.png', imageUuid: null },
          en: {
            imageName: 'kept-en.png',
            imageUrl: 'https://example.test/kept-en.png',
            imageUuid: null,
          },
        },
      }),
    ).not.toHaveProperty('icon');
  });

  it('builds sector write DTOs from uuid tickets', () => {
    const content = mapProductsPage(PAGE);
    expect(toProductsPageSectorWrite(content.sectors[0]!)).toEqual({
      image: { ar: 'sec-ar', en: null },
    });
  });
});
