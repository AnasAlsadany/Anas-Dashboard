/**
 * Design-review fixtures for projects, products, and services.
 * Not imported by the app. Shapes match the current domain models only.
 */
import type {
  LocalizedMedia as ProjectLocalizedMedia,
  Project,
  ProjectGalleryImage,
  ProjectIdentityButton,
  ProjectImage,
  ProjectMedia,
  ProjectPoint,
} from '../projects/models/project.model';
import type {
  LocalizedMedia as ProductLocalizedMedia,
  Product,
  ProductFaq,
  ProductImage,
  ProductMedia,
  ProductPoint,
  ProductSector,
  ProductStat,
  ProductUnit,
} from '../products/models/product.model';
import type {
  LocalizedMedia as ServiceLocalizedMedia,
  Service,
  ServiceFaq,
  ServiceImage,
  ServiceLinkedProject,
  ServicePoint,
  ServiceSector,
  ServiceWhyImage,
  ServiceWhyItem,
} from '../services/models/service.model';

const BRAND = '/images/brand.svg';
const PARTNER = '/images/partner-card.svg';
const AVATAR = '/images/avatar-placeholder.svg';
const EMPTY_STAT = '/images/emptyStat.svg';
const FLAG_SA = '/images/flag-sa.png';
const FLAG_GB = '/images/flag-gb.svg';
const IDENTITY_SCREEN = '/images/identity-screen.png';

type LocaleText = { ar: string; en: string };

function text(ar = '', en = ''): LocaleText {
  return { ar, en };
}

function projectShot(
  imageUrl: string,
  imageName: string,
  imageUuid: string | null = null,
  downloadUrl?: string,
): ProjectImage {
  return downloadUrl
    ? { imageName, imageUrl, imageUuid, downloadUrl }
    : { imageName, imageUrl, imageUuid };
}

function productShot(imageUrl: string, imageName: string, imageUuid: string | null = null): ProductImage {
  return { imageName, imageUrl, imageUuid };
}

function serviceShot(imageUrl: string, imageName: string, imageUuid: string | null = null): ServiceImage {
  return { imageName, imageUrl, imageUuid };
}

const emptyProjectShot: ProjectImage = { imageName: '', imageUrl: '', imageUuid: null };
const emptyProductShot: ProductImage = { imageName: '', imageUrl: '', imageUuid: null };
const emptyServiceShot: ServiceImage = { imageName: '', imageUrl: '', imageUuid: null };

function projectMediaPair(ar: ProjectImage, en: ProjectImage = emptyProjectShot): ProjectLocalizedMedia {
  return { ar, en };
}

function productMediaPair(ar: ProductImage, en: ProductImage = emptyProductShot): ProductLocalizedMedia {
  return { ar, en };
}

function serviceMediaPair(ar: ServiceImage, en: ServiceImage = emptyServiceShot): ServiceLocalizedMedia {
  return { ar, en };
}

function projectIcon(id: string): ProjectLocalizedMedia {
  return projectMediaPair(projectShot(`icon:${id}`, id));
}

function productIcon(id: string): ProductLocalizedMedia {
  return productMediaPair(productShot(`icon:${id}`, id));
}

function serviceIcon(id: string): ServiceLocalizedMedia {
  return serviceMediaPair(serviceShot(`icon:${id}`, id));
}

function projectPoint(
  id: string,
  title: LocaleText,
  body: LocaleText,
  image: ProjectLocalizedMedia,
  extra: Pick<ProjectPoint, 'subject' | 'subjectInput'> = {},
): ProjectPoint {
  return { id, title, body, image, ...extra };
}

function projectMediaItem(
  id: string,
  title: LocaleText,
  body: LocaleText,
  image: ProjectLocalizedMedia,
): ProjectMedia {
  return { id, title, body, image };
}

function projectGallery(id: string, image: ProjectLocalizedMedia): ProjectGalleryImage {
  return { id, image };
}

function projectIdentity(
  id: string,
  title: LocaleText,
  body: LocaleText,
  images: ProjectGalleryImage[],
): ProjectIdentityButton {
  return { id, title, body, images };
}

function identityScreen(id: string): ProjectGalleryImage {
  const shot = projectShot(IDENTITY_SCREEN, `${id}.png`, `file-${id}`, IDENTITY_SCREEN);
  return projectGallery(id, projectMediaPair(shot, shot));
}

function productPoint(
  id: string,
  title: LocaleText,
  body: LocaleText,
  image: ProductLocalizedMedia,
): ProductPoint {
  return { id, title, body, image };
}

function productStat(
  id: string,
  value: LocaleText,
  label: LocaleText,
  body: LocaleText,
  image: ProductLocalizedMedia,
): ProductStat {
  return { id, value, label, body, image };
}

function productMediaItem(
  id: string,
  title: LocaleText,
  body: LocaleText,
  image: ProductLocalizedMedia,
): ProductMedia {
  return { id, title, body, image };
}

function productSector(id: string, image: ProductLocalizedMedia): ProductSector {
  return { id, image };
}

function productUnit(
  id: string,
  title: LocaleText,
  body: LocaleText,
  image: ProductLocalizedMedia,
  points: ProductPoint[],
): ProductUnit {
  return { id, title, body, image, points };
}

function productFaq(id: string, question: LocaleText, answer: LocaleText): ProductFaq {
  return { id, question, answer };
}

function serviceWhy(id: string, title: LocaleText, image: ServiceLocalizedMedia): ServiceWhyItem {
  return { id, title, image };
}

function servicePoint(
  id: string,
  title: LocaleText,
  body: LocaleText,
  image: ServiceLocalizedMedia,
): ServicePoint {
  return { id, title, body, image };
}

function serviceSector(id: string, image: ServiceLocalizedMedia): ServiceSector {
  return { id, image };
}

function serviceFaq(id: string, question: LocaleText, answer: LocaleText): ServiceFaq {
  return { id, question, answer };
}

function serviceWhyImage(title: LocaleText, image: ServiceLocalizedMedia): ServiceWhyImage {
  return { title, image };
}

function linkedProject(
  id: string,
  title: LocaleText,
  description: LocaleText,
  coverUrl: string,
  published: boolean,
  visible: boolean,
): ServiceLinkedProject {
  return { id, title, description, coverUrl, published, visible };
}

const emptyProjectMedia = projectMediaPair(emptyProjectShot);
const emptyProductMedia = productMediaPair(emptyProductShot);
const emptyServiceMedia = serviceMediaPair(emptyServiceShot);

const emptySeo = {
  slug: text(),
  title: text(),
  keywords: text(),
  description: text(),
};

export const designReviewProjects: readonly Project[] = [
  {
    id: 'waslny',
    code: '10021',
    published: true,
    name: text('موقع وتطبيق وصلني للخدمات السريعة', 'Waslny website and app'),
    summary: text(
      'منصة تربط العملاء بمزودي الخدمات القريبة، وتتابع الطلب من الإسناد حتى التقييم.',
      'A platform that connects customers with nearby providers and follows each request through to review.',
    ),
    cover: projectMediaPair(
      projectShot(BRAND, 'waslny-cover-ar.svg', 'file-waslny-cover-ar', BRAND),
      projectShot(FLAG_GB, 'waslny-cover-en.svg', 'file-waslny-cover-en', FLAG_GB),
    ),
    coverTitle: text('غلاف وصلني', 'Waslny cover'),
    coverAlt: text('واجهة تطبيق وصلني على الجوال', 'Waslny app on a phone'),
    thumb: projectMediaPair(
      projectShot(PARTNER, 'waslny-thumb-ar.svg', 'file-waslny-thumb-ar'),
      projectShot(AVATAR, 'waslny-thumb-en.svg', 'file-waslny-thumb-en'),
    ),
    thumbTitle: text('مصغرة وصلني', 'Waslny thumbnail'),
    thumbAlt: text('أيقونة وصلني المصغرة', 'Waslny thumbnail mark'),
    categories: [
      projectPoint(
        'waslny-category-1',
        text('تجربة المستخدم', 'User experience'),
        text('مسارات طلب واضحة من الخريطة حتى الدفع.', 'Clear request paths from the map to payment.'),
        projectIcon('fi-br-grid'),
      ),
      projectPoint(
        'waslny-category-2',
        text('التطوير', 'Development'),
        text('تطبيق جوال وموقع إدارة لمزودي الخدمة.', 'A mobile app and a provider admin site.'),
        projectIcon('fi-br-globe'),
      ),
      projectPoint(
        'waslny-category-3',
        text('التشغيل السحابي', 'Cloud operations'),
        text('متابعة الطلبات والتنبيهات من لوحة واحدة.', 'Request tracking and alerts from one board.'),
        projectIcon('fi-br-headset'),
      ),
    ],
    aboutCards: [
      projectPoint(
        'waslny-about-1',
        text('لماذا وصلني', 'Why Waslny'),
        text(
          'يجمع الطلب والمزوّد والتقييم في رحلة واحدة بدل الاتصالات المتفرقة.',
          'It keeps the request, the provider, and the review in one journey.',
        ),
        projectMediaPair(projectShot(PARTNER, 'waslny-about-1.svg', 'file-waslny-about-1')),
        {
          subject: text('الخدمات القريبة', 'Nearby services'),
          subjectInput: text('الخدمات القريبة', 'Nearby services'),
        },
      ),
      projectPoint(
        'waslny-about-2',
        text('نطاق العمل', 'Scope'),
        text('يغطي الأفراد ومزودي الخدمة وفرق التشغيل.', 'Covers customers, providers, and operations teams.'),
        projectMediaPair(projectShot(BRAND, 'waslny-about-2.svg', 'file-waslny-about-2')),
        { subject: text('التشغيل', 'Operations') },
      ),
    ],
    challenges: [
      projectPoint(
        'waslny-challenge-1',
        text('تعدد قنوات الطلب', 'Too many request channels'),
        text('الطلبات كانت تصل عبر الاتصال والواتساب دون سجل موحد.', 'Requests arrived by phone and chat with no shared record.'),
        projectIcon('fi-br-hastag'),
      ),
      projectPoint(
        'waslny-challenge-2',
        text('صعوبة إسناد أقرب مزود', 'Hard to assign the nearest provider'),
        text('لا توجد خريطة حية لمواقع المزودين المتاحين.', 'There was no live map of available providers.'),
        projectIcon('fi-br-home-location'),
      ),
    ],
    tools: [
      projectMediaItem(
        'waslny-tool-1',
        text('خريطة الإسناد', 'Dispatch map'),
        text('تعرض المزودين المتاحين حول العميل.', 'Shows available providers around the customer.'),
        projectMediaPair(projectShot(FLAG_SA, 'waslny-tool-1.png', 'file-waslny-tool-1', FLAG_SA)),
      ),
      projectMediaItem(
        'waslny-tool-2',
        text('سجل التقييم', 'Review log'),
        text('يحفظ تقييم العميل بعد إغلاق الطلب.', 'Stores the customer review after the request closes.'),
        projectMediaPair(projectShot(AVATAR, 'waslny-tool-2.svg', 'file-waslny-tool-2')),
      ),
    ],
    solutions: [
      projectPoint(
        'waslny-solution-1',
        text('طلب من الخريطة', 'Request from the map'),
        text('العميل يختار الخدمة ويرى المزود الأقرب.', 'The customer picks a service and sees the nearest provider.'),
        projectIcon('fi-br-home-location-alt'),
      ),
      projectPoint(
        'waslny-solution-2',
        text('متابعة حتى الإغلاق', 'Follow-through to closure'),
        text('حالة الطلب ظاهرة للعميل والمزوّد ولوحة التشغيل.', 'Request status is visible to the customer, provider, and operations board.'),
        projectIcon('fi-br-hourglass'),
      ),
    ],
    solutionsImage: projectMediaItem(
      'waslny-solutions-image',
      text('لقطة رحلة الطلب', 'Request journey still'),
      text('من إنشاء الطلب حتى التقييم.', 'From creating the request through to the review.'),
      projectMediaPair(projectShot(PARTNER, 'waslny-solutions.svg', 'file-waslny-solutions', PARTNER)),
    ),
    gallery: [
      projectGallery('waslny-gallery-1', projectMediaPair(projectShot(BRAND, 'waslny-gallery-1.svg', 'file-waslny-g1', BRAND))),
      projectGallery('waslny-gallery-2', projectMediaPair(projectShot(PARTNER, 'waslny-gallery-2.svg', 'file-waslny-g2', PARTNER))),
      projectGallery('waslny-gallery-3', projectMediaPair(projectShot(FLAG_SA, 'waslny-gallery-3.png', 'file-waslny-g3'))),
    ],
    features: [
      projectPoint(
        'waslny-feature-1',
        text('إسناد تلقائي', 'Automatic assignment'),
        text('يقترح أقرب مزود متاح حسب نوع الخدمة.', 'Suggests the nearest available provider for the service type.'),
        projectIcon('fi-br-globe'),
      ),
      projectPoint(
        'waslny-feature-2',
        text('تنبيه للعميل', 'Customer alert'),
        text('يصل إشعار عند قبول الطلب وعند الوصول.', 'A notice is sent when the request is accepted and on arrival.'),
        projectIcon('fi-br-headphones'),
      ),
    ],
    results: [
      projectPoint(
        'waslny-result-1',
        text('زمن استجابة أقصر', 'Shorter response time'),
        text('انخفض متوسط الإسناد بعد توحيد قناة الطلب.', 'Average assignment time dropped after the request channel was unified.'),
        projectIcon('fi-br-hourglass-end'),
      ),
      projectPoint(
        'waslny-result-2',
        text('سجل تقييم واضح', 'A clear review record'),
        text('كل طلب مغلق يحتفظ بتقييم ظاهر للتشغيل.', 'Every closed request keeps a review the operations team can see.'),
        projectIcon('fi-br-heart'),
      ),
    ],
    identityButtons: [
      projectIdentity(
        'waslny-identity-1',
        text('لوحة التحكم', 'Control panel'),
        text(
          'وصف نصي قصير تعريفي عن كود التقنية يتم كتابتة — مصدرها فريق العمل لاحقًا ليتم التعبير عن المراد بشكلل ادق.',
          'A short introductory description of CodeTech — supplied later by the team so the intended meaning is stated more precisely.',
        ),
        [identityScreen('waslny-id-1'), identityScreen('waslny-id-2'), identityScreen('waslny-id-3'), identityScreen('waslny-id-4')],
      ),
      projectIdentity('waslny-identity-2', text('', ''), text('', ''), []),
      projectIdentity('waslny-identity-3', text('', ''), text('', ''), []),
      projectIdentity('waslny-identity-4', text('', ''), text('', ''), []),
      projectIdentity('waslny-identity-5', text('', ''), text('', ''), []),
      projectIdentity('waslny-identity-6', text('', ''), text('', ''), []),
    ],
    seo: {
      slug: text('waslny', 'waslny'),
      title: text('وصلني للخدمات السريعة', 'Waslny fast services'),
      keywords: text('وصلني, خدمات قريبة, إسناد', 'waslny, nearby services, dispatch'),
      description: text(
        'منصة تربط العملاء بأقرب مزود خدمة وتتابع الطلب حتى التقييم.',
        'A platform that links customers to the nearest provider and follows the request through review.',
      ),
    },
  },
  {
    id: 'field-ops',
    code: '10022',
    published: true,
    name: text('نظام الجولات الميدانية', ''),
    summary: text('تخطيط جولات الفرق ومتابعة مواقعهم أثناء اليوم.', ''),
    cover: projectMediaPair(projectShot(FLAG_SA, 'field-ops-cover.png', 'file-field-cover')),
    coverTitle: text('غلاف الجولات', ''),
    coverAlt: text('', ''),
    thumb: emptyProjectMedia,
    thumbTitle: text('', ''),
    thumbAlt: text('', ''),
    categories: [
      projectPoint(
        'field-category-1',
        text('الميدان', ''),
        text('جولات يومية للفرق.', ''),
        projectIcon('fi-br-home-location'),
      ),
    ],
    aboutCards: [
      projectPoint('field-about-1', text('عن النظام', ''), text('', ''), emptyProjectMedia, {
        subjectInput: text('جولات', ''),
      }),
    ],
    challenges: [
      projectPoint('field-challenge-1', text('غياب موقع الفريق', ''), text('', ''), emptyProjectMedia),
    ],
    tools: [projectMediaItem('field-tool-1', text('قائمة الجولة', ''), text('', ''), emptyProjectMedia)],
    solutions: [
      projectPoint('field-solution-1', text('مسار اليوم', ''), text('ترتيب الزيارات على الخريطة.', ''), projectIcon('fi-br-grid-alt')),
    ],
    solutionsImage: projectMediaItem('field-solutions-image', text('', ''), text('', ''), emptyProjectMedia),
    gallery: [
      projectGallery('field-gallery-1', projectMediaPair(projectShot(EMPTY_STAT, 'field-gallery.svg', 'file-field-g1'))),
      projectGallery('field-gallery-2', emptyProjectMedia),
    ],
    features: [projectPoint('field-feature-1', text('تنبيه التأخير', ''), text('', ''), emptyProjectMedia)],
    results: [projectPoint('field-result-1', text('', ''), text('', ''), emptyProjectMedia)],
    identityButtons: [
      projectIdentity('field-identity-1', text('هوية التقارير', ''), text('', ''), [
        projectGallery('field-id-1', projectMediaPair(projectShot(BRAND, 'field-id-1.svg', 'file-field-id-1'))),
        projectGallery('field-id-2', emptyProjectMedia),
        projectGallery('field-id-3', emptyProjectMedia),
        projectGallery('field-id-4', emptyProjectMedia),
      ]),
    ],
    seo: {
      slug: text('field-ops', ''),
      title: text('نظام الجولات الميدانية', ''),
      keywords: text('جولات, ميدان', ''),
      description: text('تخطيط جولات الفرق الميدانية خلال اليوم.', ''),
    },
  },
  {
    id: 'care-draft',
    code: '10023',
    published: false,
    name: text('مسودة بوابة العناية', ''),
    summary: text('', ''),
    cover: emptyProjectMedia,
    coverTitle: text('', ''),
    coverAlt: text('', ''),
    thumb: emptyProjectMedia,
    thumbTitle: text('', ''),
    thumbAlt: text('', ''),
    categories: [projectPoint('care-category-1', text('', ''), text('', ''), emptyProjectMedia)],
    aboutCards: [projectPoint('care-about-1', text('', ''), text('', ''), emptyProjectMedia)],
    challenges: [projectPoint('care-challenge-1', text('', ''), text('', ''), emptyProjectMedia)],
    tools: [projectMediaItem('care-tool-1', text('', ''), text('', ''), emptyProjectMedia)],
    solutions: [projectPoint('care-solution-1', text('', ''), text('', ''), emptyProjectMedia)],
    solutionsImage: projectMediaItem('care-solutions-image', text('', ''), text('', ''), emptyProjectMedia),
    gallery: [projectGallery('care-gallery-1', emptyProjectMedia)],
    features: [projectPoint('care-feature-1', text('', ''), text('', ''), emptyProjectMedia)],
    results: [projectPoint('care-result-1', text('', ''), text('', ''), emptyProjectMedia)],
    identityButtons: [
      projectIdentity('care-identity-1', text('', ''), text('', ''), [
        projectGallery('care-id-1', emptyProjectMedia),
        projectGallery('care-id-2', emptyProjectMedia),
        projectGallery('care-id-3', emptyProjectMedia),
        projectGallery('care-id-4', emptyProjectMedia),
      ]),
    ],
    seo: emptySeo,
  },
];

export const designReviewProducts: readonly Product[] = [
  {
    id: 'itsm',
    code: '20011',
    published: true,
    name: text('نظام إدارة خدمات تقنية المعلومات', 'IT service management system'),
    summary: text(
      'يدير الطلبات والأصول والتغييرات، ويعرض حالة العمل في لوحات وتقارير.',
      'Manages requests, assets, and changes, and shows the work status in boards and reports.',
    ),
    cover: productMediaPair(
      productShot(BRAND, 'itsm-cover-ar.svg', 'file-itsm-cover-ar'),
      productShot(FLAG_GB, 'itsm-cover-en.svg', 'file-itsm-cover-en'),
    ),
    coverTitle: text('غلاف نظام الخدمات', 'Service system cover'),
    coverAlt: text('لوحة طلبات تقنية المعلومات', 'IT request board'),
    thumb: productMediaPair(productShot(PARTNER, 'itsm-thumb.svg', 'file-itsm-thumb')),
    thumbTitle: text('مصغرة النظام', 'System thumbnail'),
    thumbAlt: text('علامة نظام الخدمات', 'Service system mark'),
    features: [
      productPoint('itsm-feature-1', text('إدارة الأصول', 'Asset management'), text('سجل للأجهزة والتراخيص.', 'A record of devices and licenses.'), productIcon('fi-br-id-badge')),
      productPoint('itsm-feature-2', text('إدارة الطلبات', 'Request management'), text('مسار واحد من الفتح حتى الإغلاق.', 'One path from opening a request to closing it.'), productIcon('fi-br-headset')),
      productPoint('itsm-feature-3', text('التقارير', 'Reports'), text('أرقام يومية لحالة الفرق.', 'Daily numbers for the teams.'), productIcon('fi-br-grid')),
    ],
    stats: [
      productStat('itsm-stat-1', text('+12', '+12'), text('جهة مستخدمة', 'Organizations'), text('جهات تشغّل النظام يوميًا.', 'Organizations running the system daily.'), productMediaPair(productShot(EMPTY_STAT, 'itsm-stat-1.svg', 'file-itsm-stat-1'))),
      productStat('itsm-stat-2', text('+40', '+40'), text('طلب يومي', 'Daily requests'), text('طلبات تُغلق في اليوم نفسه.', 'Requests closed the same day.'), productMediaPair(productShot(PARTNER, 'itsm-stat-2.svg', 'file-itsm-stat-2'))),
      productStat('itsm-stat-3', text('+6', '+6'), text('لوحات', 'Boards'), text('لوحات للأصول والطلبات والتغيير.', 'Boards for assets, requests, and change.'), emptyProductMedia),
    ],
    sectors: [
      productSector('itsm-sector-1', productMediaPair(productShot(BRAND, 'itsm-sector-gov.svg', 'file-itsm-sec-1'), productShot(FLAG_GB, 'itsm-sector-gov-en.svg', 'file-itsm-sec-1-en'))),
      productSector('itsm-sector-2', productMediaPair(productShot(PARTNER, 'itsm-sector-health.svg', 'file-itsm-sec-2'))),
      productSector('itsm-sector-3', emptyProductMedia),
    ],
    challenges: [
      productPoint('itsm-challenge-1', text('تعدد الأنظمة', 'Many systems'), text('الأصول والطلبات كانت في أدوات منفصلة.', 'Assets and requests lived in separate tools.'), productIcon('fi-br-grid-alt')),
      productPoint('itsm-challenge-2', text('تأخر التنفيذ', 'Slow delivery'), text('لا يوجد مسار واضح لمالك الطلب.', 'There was no clear path for the request owner.'), productIcon('fi-br-hourglass')),
    ],
    solution: productMediaItem(
      'itsm-solution',
      text('منصة خدمات موحدة', 'One service platform'),
      text('تربط الطلب والأصل والتغيير في سجل واحد.', 'Connects the request, the asset, and the change in one record.'),
      productMediaPair(productShot(BRAND, 'itsm-solution.svg', 'file-itsm-solution')),
    ),
    offer: [
      productPoint('itsm-offer-1', text('ما هو؟', 'What is it?'), text('نظام لمتابعة خدمات تقنية المعلومات.', 'A system for following IT services.'), productIcon('fi-br-head-side-thinking')),
      productPoint('itsm-offer-2', text('لمن صُمم؟', 'Who is it for?'), text('لفرق الدعم وإدارة الأصول.', 'For support teams and asset managers.'), productIcon('fi-br-id-badge')),
    ],
    results: [
      productPoint('itsm-result-1', text('وقت أقل للإغلاق', 'Less time to close'), text('الطلب يصل لمالكه دون تحويل يدوي.', 'The request reaches its owner without a manual handoff.'), productIcon('fi-br-hourglass-end')),
      productPoint('itsm-result-2', text('أخطاء أقل', 'Fewer errors'), text('الأصل المرتبط بالطلب ظاهر داخل التذكرة.', 'The asset linked to the request is visible inside the ticket.'), productIcon('fi-br-heart')),
    ],
    tools: [
      productMediaItem('itsm-tool-1', text('لوحة الطلبات', 'Request board'), text('تعرض المفتوح والمغلق اليوم.', 'Shows what is open and what closed today.'), productMediaPair(productShot(PARTNER, 'itsm-tool.svg', 'file-itsm-tool'))),
    ],
    integrations: [
      productMediaItem('itsm-integration-1', text('البريد', 'Email'), text('يفتح تذكرة من رسالة واردة.', 'Opens a ticket from an incoming message.'), productIcon('fi-br-headphones')),
      productMediaItem('itsm-integration-2', text('الدليل', 'Directory'), text('', ''), productIcon('fi-br-id-badge')),
    ],
    units: [
      productUnit(
        'itsm-unit-1',
        text('إدارة الطلبات', 'Request management'),
        text('فتح الطلب وتعيينه وإغلاقه من شاشة واحدة.', 'Open, assign, and close a request from one screen.'),
        productMediaPair(productShot(BRAND, 'itsm-unit-1.svg', 'file-itsm-unit-1')),
        [
          productPoint('itsm-unit-1-point-1', text('التعيين', 'Assignment'), text('اختيار فريق الدعم.', 'Pick the support team.'), productIcon('fi-br-headset')),
          productPoint('itsm-unit-1-point-2', text('الأولوية', 'Priority'), text('ترتيب الطلبات العاجلة.', 'Order the urgent requests.'), productIcon('fi-br-hastag')),
        ],
      ),
      productUnit(
        'itsm-unit-2',
        text('إدارة الأصول', 'Asset management'),
        text('', ''),
        emptyProductMedia,
        [productPoint('itsm-unit-2-point-1', text('الجهاز', 'Device'), text('', ''), emptyProductMedia)],
      ),
    ],
    steps: [
      productPoint('itsm-step-1', text('تعريف الخدمات', 'Define services'), text('حصر الخدمات التي يستقبلها المكتب.', 'List the services the desk accepts.'), productMediaPair(productShot(BRAND, 'itsm-step-1.svg', 'file-itsm-step-1'))),
      productPoint('itsm-step-2', text('ربط الأصول', 'Link assets'), text('', ''), emptyProductMedia),
    ],
    identity: [
      productMediaItem('itsm-identity-1', text('الواجهة الرئيسية', 'Home screen'), text('قائمة الطلبات المفتوحة.', 'The list of open requests.'), productMediaPair(productShot(PARTNER, 'itsm-identity-1.svg', 'file-itsm-id-1'))),
      productMediaItem('itsm-identity-2', text('الجوال', 'Mobile'), text('', ''), emptyProductMedia),
    ],
    faqs: [
      productFaq(
        'itsm-faq-1',
        text('هل يمكن تعديل النصوص بعد التسليم؟', 'Can the text be edited after delivery?'),
        text('نعم، من لوحة عربية دون الحاجة إلى مطور.', 'Yes, from an Arabic board, without a developer.'),
      ),
      productFaq('itsm-faq-2', text('هل يدعم أكثر من فريق؟', 'Does it support more than one team?'), text('', '')),
    ],
    highlights: [
      productPoint('itsm-highlight-1', text('دعم مستمر', 'Ongoing support'), text('تحديثات ومساعدة بعد الإطلاق.', 'Updates and help after launch.'), productIcon('fi-br-headset')),
      productPoint('itsm-highlight-2', text('توسع تدريجي', 'Room to grow'), text('إضافة خدمات جديدة دون إعادة بناء.', 'Add services without rebuilding.'), productIcon('fi-br-grid')),
    ],
    seo: {
      slug: text('it-services', 'it-services'),
      title: text('نظام إدارة خدمات تقنية المعلومات', 'IT service management'),
      keywords: text('طلبات, أصول, دعم', 'requests, assets, support'),
      description: text(
        'نظام لمتابعة طلبات تقنية المعلومات والأصول والتقارير.',
        'A system for IT requests, assets, and reports.',
      ),
    },
  },
  {
    id: 'travel-desk',
    code: '20012',
    published: true,
    name: text('مكتب حجوزات السفر', 'Travel booking desk'),
    summary: text('يدير الحجوزات والرحلات من شاشة واحدة.', 'Manages bookings and trips from one screen.'),
    cover: productMediaPair(productShot(FLAG_SA, 'travel-cover.png', 'file-travel-cover')),
    coverTitle: text('غلاف الحجوزات', 'Booking cover'),
    coverAlt: text('', ''),
    thumb: emptyProductMedia,
    thumbTitle: text('', ''),
    thumbAlt: text('', ''),
    features: [
      productPoint('travel-feature-1', text('الحجوزات', 'Bookings'), text('', ''), productIcon('fi-br-globe')),
    ],
    stats: [
      productStat('travel-stat-1', text('+3', ''), text('فروع', ''), text('', ''), emptyProductMedia),
    ],
    sectors: [productSector('travel-sector-1', productMediaPair(productShot(AVATAR, 'travel-sector.svg', 'file-travel-sec')))],
    challenges: [productPoint('travel-challenge-1', text('تشتت الحجوزات', ''), text('', ''), emptyProductMedia)],
    solution: productMediaItem('travel-solution', text('سجل حجز واحد', 'One booking record'), text('', ''), emptyProductMedia),
    offer: [productPoint('travel-offer-1', text('أين يُستخدم؟', 'Where is it used?'), text('مكاتب السفر.', 'Travel offices.'), emptyProductMedia)],
    results: [productPoint('travel-result-1', text('', ''), text('', ''), emptyProductMedia)],
    tools: [productMediaItem('travel-tool-1', text('', ''), text('', ''), emptyProductMedia)],
    integrations: [productMediaItem('travel-integration-1', text('', ''), text('', ''), emptyProductMedia)],
    units: [
      productUnit('travel-unit-1', text('الرحلات', 'Trips'), text('', ''), emptyProductMedia, [
        productPoint('travel-unit-1-point-1', text('', ''), text('', ''), emptyProductMedia),
      ]),
    ],
    steps: [productPoint('travel-step-1', text('', ''), text('', ''), emptyProductMedia)],
    identity: [productMediaItem('travel-identity-1', text('', ''), text('', ''), emptyProductMedia)],
    faqs: [productFaq('travel-faq-1', text('هل يدعم أكثر من فرع؟', ''), text('', ''))],
    highlights: [productPoint('travel-highlight-1', text('', ''), text('', ''), emptyProductMedia)],
    seo: {
      slug: text('travel-desk', 'travel-desk'),
      title: text('مكتب حجوزات السفر', ''),
      keywords: text('', ''),
      description: text('', ''),
    },
  },
  {
    id: 'archive-box',
    code: '20013',
    published: false,
    name: text('مسودة أرشيف الوثائق', ''),
    summary: text('', ''),
    cover: emptyProductMedia,
    coverTitle: text('', ''),
    coverAlt: text('', ''),
    thumb: emptyProductMedia,
    thumbTitle: text('', ''),
    thumbAlt: text('', ''),
    features: [productPoint('archive-feature-1', text('', ''), text('', ''), emptyProductMedia)],
    stats: [productStat('archive-stat-1', text('', ''), text('', ''), text('', ''), emptyProductMedia)],
    sectors: [productSector('archive-sector-1', emptyProductMedia)],
    challenges: [productPoint('archive-challenge-1', text('', ''), text('', ''), emptyProductMedia)],
    solution: productMediaItem('archive-solution', text('', ''), text('', ''), emptyProductMedia),
    offer: [productPoint('archive-offer-1', text('', ''), text('', ''), emptyProductMedia)],
    results: [productPoint('archive-result-1', text('', ''), text('', ''), emptyProductMedia)],
    tools: [productMediaItem('archive-tool-1', text('', ''), text('', ''), emptyProductMedia)],
    integrations: [productMediaItem('archive-integration-1', text('', ''), text('', ''), emptyProductMedia)],
    units: [
      productUnit('archive-unit-1', text('', ''), text('', ''), emptyProductMedia, [
        productPoint('archive-unit-1-point-1', text('', ''), text('', ''), emptyProductMedia),
      ]),
    ],
    steps: [productPoint('archive-step-1', text('', ''), text('', ''), emptyProductMedia)],
    identity: [productMediaItem('archive-identity-1', text('', ''), text('', ''), emptyProductMedia)],
    faqs: [productFaq('archive-faq-1', text('', ''), text('', ''))],
    highlights: [productPoint('archive-highlight-1', text('', ''), text('', ''), emptyProductMedia)],
    seo: emptySeo,
  },
];

export const designReviewServices: readonly Service[] = [
  {
    id: 'web-development',
    code: '30031',
    icon: 'pi-globe',
    iconUrl: BRAND,
    iconUuid: 'file-service-web-icon',
    published: true,
    name: text('تطوير المواقع', 'Website development'),
    description: text(
      'مواقع تعريفية ومتاجر سريعة، مع لوحة عربية لإدارة المحتوى بعد التسليم.',
      'Corporate sites and stores, with an Arabic board for content after delivery.',
    ),
    whyImage: serviceWhyImage(
      text('حضور رقمي واضح', 'A clear digital presence'),
      serviceMediaPair(serviceShot(PARTNER, 'web-why.svg', 'file-web-why')),
    ),
    whyItems: [
      serviceWhy('web-why-1', text('وصول أوسع', 'Wider reach'), serviceIcon('fi-br-globe')),
      serviceWhy('web-why-2', text('تجربة هادئة', 'A calm experience'), serviceIcon('fi-br-heart')),
      serviceWhy('web-why-3', text('أمان ظاهر', 'Visible security'), serviceIcon('fi-br-id-badge')),
    ],
    solutions: [
      servicePoint('web-solution-1', text('موقع تعريفي', 'Corporate website'), text('صفحات تعرض الخدمات وفريق العمل.', 'Pages for the services and the team.'), serviceIcon('fi-br-globe')),
      servicePoint('web-solution-2', text('متجر', 'Store'), text('عرض المنتجات وطلبها من الموقع.', 'Show products and take orders on the site.'), serviceIcon('fi-br-grid')),
    ],
    stages: [
      servicePoint('web-stage-1', text('فهم المطلوب', 'Understand the brief'), text('نحصر الصفحات والجمهور قبل التصميم.', 'We list the pages and the audience before design.'), serviceMediaPair(serviceShot(BRAND, 'web-stage-1.svg', 'file-web-stage-1'))),
      servicePoint('web-stage-2', text('البناء والإطلاق', 'Build and launch'), text('نربط الواجهة بالمحتوى ثم نطلق الموقع.', 'We connect the interface to the content, then launch.'), serviceMediaPair(serviceShot(PARTNER, 'web-stage-2.svg', 'file-web-stage-2'))),
    ],
    features: [
      servicePoint('web-feature-1', text('متجاوب', 'Responsive'), text('يعمل على الجوال والمكتب.', 'Works on the phone and the desk.'), serviceMediaPair(serviceShot(AVATAR, 'web-feature-1.svg', 'file-web-feature-1'))),
      servicePoint('web-feature-2', text('جاهز للبحث', 'Search ready'), text('', ''), emptyServiceMedia),
    ],
    projectIds: ['waslny', 'field-ops'],
    linkedProjects: [
      linkedProject(
        'waslny',
        text('موقع وتطبيق وصلني', 'Waslny website and app'),
        text('طلب الخدمة من الخريطة حتى التقييم.', 'The service request from the map through review.'),
        BRAND,
        true,
        true,
      ),
      linkedProject(
        'field-ops',
        text('نظام الجولات الميدانية', 'Field rounds system'),
        text('مخفي عن صفحة الخدمة.', 'Hidden from the service page.'),
        FLAG_SA,
        true,
        false,
      ),
    ],
    sectors: [
      serviceSector('web-sector-1', serviceMediaPair(serviceShot(BRAND, 'web-sector-1.svg', 'file-web-sec-1'), serviceShot(FLAG_GB, 'web-sector-1-en.svg', 'file-web-sec-1-en'))),
      serviceSector('web-sector-2', serviceMediaPair(serviceShot(PARTNER, 'web-sector-2.svg', 'file-web-sec-2'))),
      serviceSector('web-sector-3', emptyServiceMedia),
    ],
    faqs: [
      serviceFaq(
        'web-faq-1',
        text('كم يستغرق الموقع؟', 'How long does a site take?'),
        text('غالبًا من أربعة إلى عشرة أسابيع حسب عدد الصفحات.', 'Usually four to ten weeks, depending on the page count.'),
      ),
      serviceFaq('web-faq-2', text('هل يوجد دعم بعد الإطلاق؟', 'Is there support after launch?'), text('نعم، لفترة يتفق عليها عند التسليم.', '')),
    ],
  },
  {
    id: 'mobile-apps',
    code: '30032',
    icon: 'pi-mobile',
    iconUrl: 'icon:fi-br-globe',
    iconUuid: null,
    published: true,
    name: text('تطبيقات الجوال', ''),
    description: text('تطبيقات للعملاء والفرق الميدانية.', ''),
    whyImage: serviceWhyImage(text('', ''), emptyServiceMedia),
    whyItems: [serviceWhy('mobile-why-1', text('تنفيذ أسرع', ''), serviceIcon('fi-br-hourglass'))],
    solutions: [
      servicePoint('mobile-solution-1', text('تطبيق عميل', ''), text('', ''), emptyServiceMedia),
    ],
    stages: [servicePoint('mobile-stage-1', text('النموذج', ''), text('', ''), emptyServiceMedia)],
    features: [servicePoint('mobile-feature-1', text('إشعار', ''), text('', ''), serviceIcon('fi-br-headphones'))],
    projectIds: ['waslny'],
    linkedProjects: [
      linkedProject('waslny', text('وصلني', ''), text('', ''), BRAND, true, true),
    ],
    sectors: [serviceSector('mobile-sector-1', emptyServiceMedia)],
    faqs: [serviceFaq('mobile-faq-1', text('هل يعمل على النظامين؟', ''), text('', ''))],
  },
  {
    id: 'advisory-draft',
    code: '30033',
    icon: '',
    iconUrl: '',
    iconUuid: null,
    published: false,
    name: text('مسودة الاستشارة الرقمية', ''),
    description: text('', ''),
    whyImage: serviceWhyImage(text('', ''), emptyServiceMedia),
    whyItems: [serviceWhy('advisory-why-1', text('', ''), emptyServiceMedia)],
    solutions: [servicePoint('advisory-solution-1', text('', ''), text('', ''), emptyServiceMedia)],
    stages: [servicePoint('advisory-stage-1', text('', ''), text('', ''), emptyServiceMedia)],
    features: [servicePoint('advisory-feature-1', text('', ''), text('', ''), emptyServiceMedia)],
    projectIds: [],
    linkedProjects: [],
    sectors: [serviceSector('advisory-sector-1', emptyServiceMedia)],
    faqs: [serviceFaq('advisory-faq-1', text('', ''), text('', ''))],
  },
];

export const designReviewMockData = {
  projects: designReviewProjects,
  products: designReviewProducts,
  services: designReviewServices,
};
