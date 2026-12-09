import type { FileObject } from '../../../core/http/api.model';
import type { AppLanguage } from '../../../core/i18n/language';
import type {
  ProductsPageDto,
  ProductsPageFeatureDto,
  ProductsPageFeatureWriteDto,
  ProductsPageSectorDto,
  ProductsPageSectorWriteDto,
} from '../models/products-page.api';
import {
  emptyProductImage,
  localeText,
  type LocaleText,
  type ProductImage,
} from '../models/product.model';
import type {
  ProductsPageContent,
  ProductsPageFeature,
  ProductsPageSector,
} from '../models/products-page.model';
import { mapProductMedia } from './product.mapper';

function locale(value: { ar: string | null; en: string | null } | null | undefined): LocaleText {
  return localeText(
    typeof value?.ar === 'string' ? value.ar : '',
    typeof value?.en === 'string' ? value.en : '',
  );
}

export function mapProductsPage(dto: ProductsPageDto): ProductsPageContent {
  return {
    featuresEnabled: !!dto.sections?.why_visible,
    sectorsEnabled: !!dto.sections?.sectors_visible,
    productsVisible: !!dto.sections?.products_visible,
    features: (dto.features ?? []).map(mapFeature),
    sectors: (dto.sectors ?? []).map(mapSector),
  };
}

interface LocalizedFileInput {
  ar?: FileObject | null;
  en?: FileObject | null;
}

function mapLocalizedFeatureIcon(
  value: FileObject | LocalizedFileInput | null | undefined,
): Record<AppLanguage, ProductImage> {
  if (!value || typeof value !== 'object') {
    return { ar: emptyProductImage(), en: emptyProductImage() };
  }
  if ('uuid' in value) {
    return { ar: mapProductMedia(value), en: emptyProductImage() };
  }
  return { ar: mapProductMedia(value.ar ?? null), en: mapProductMedia(value.en ?? null) };
}

function mapFeature(dto: ProductsPageFeatureDto): ProductsPageFeature {
  return {
    id: String(dto.id),
    title: locale(dto.title),
    body: locale(dto.description),
    icon: '',
    image: mapLocalizedFeatureIcon(dto.icon),
  };
}

function mapSector(dto: ProductsPageSectorDto): ProductsPageSector {
  const ar = mapProductMedia(dto.image?.ar ?? null);
  const en = mapProductMedia(dto.image?.en ?? null);
  return {
    id: String(dto.id),
    title: localeText(),
    image: { ar, en },
  };
}

export function toProductsPageFeatureWrite(
  feature: ProductsPageFeature,
  preferredLocale: AppLanguage = 'ar',
): ProductsPageFeatureWriteDto {
  const body: ProductsPageFeatureWriteDto = {
    title: { ar: feature.title.ar.trim(), en: feature.title.en.trim() },
    description: { ar: feature.body.ar.trim(), en: feature.body.en.trim() },
  };
  const fallbackLocale: AppLanguage = preferredLocale === 'ar' ? 'en' : 'ar';
  const selected = feature.image[preferredLocale].imageUrl
    ? feature.image[preferredLocale]
    : feature.image[fallbackLocale];

  if (selected.imageUuid) {
    body.icon = selected.imageUuid;
  } else if (!selected.imageUrl) {
    body.icon = null;
  }
  return body;
}

export function toProductsPageSectorWrite(sector: ProductsPageSector): ProductsPageSectorWriteDto {
  return {
    image: {
      ar: sector.image.ar.imageUuid ?? null,
      en: sector.image.en.imageUuid ?? null,
    },
  };
}
