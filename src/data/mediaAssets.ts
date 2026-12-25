const bundledSrcImages = import.meta.glob('../assets/images/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const bundledClientLogos = import.meta.glob('../assets/clients/*.{svg,png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const resolveBundledOrPublic = (filename: string): string => {
  return bundledSrcImages[`../assets/images/${filename}`] || `/images/showcase/${filename}`;
};

const resolveClientBundledOrPublic = (filename: string): string => {
  return bundledClientLogos[`../assets/clients/${filename}`] || `/images/clients/${filename}?v=2`;
};

const heroSaudiInfraImg = resolveBundledOrPublic('hero_saudi_infrastructure_1796898633684.jpg');
const steelStructureImg = resolveBundledOrPublic('steel_structure_erection_1796898631267.jpg');
const mepIndustrialPipingImg = resolveBundledOrPublic('mep_industrial_piping_1796898631817.jpg');
const securityPtzSurveillanceImg = resolveBundledOrPublic('security_ptz_surveillance_1796898632719.jpg');
const heavyEarthworkFleetImg = resolveBundledOrPublic('heavy_earthwork_fleet_1796898633025.jpg');
const industrialLogisticsComplexImg = resolveBundledOrPublic('industrial_logistics_complex_1796898634339.jpg');

export const MEDIA_ASSETS = {
  heroSaudiInfra: heroSaudiInfraImg,
  steelStructure: steelStructureImg,
  mepPiping: mepIndustrialPipingImg,
  securityPtz: securityPtzSurveillanceImg,
  heavyFleet: heavyEarthworkFleetImg,
  industrialComplex: industrialLogisticsComplexImg,
};

export const CLIENT_LOGO_FILENAMES: Record<string, string> = {
  aramco: 'aramco.svg',
  sabic: 'sabic.svg',
  pif: 'pif.svg',
  neom: 'neom.svg',
  maaden: 'maaden.svg',
  kaust: 'kaust_text.svg',
  hadeed: 'hadeed.svg',
  kafd: 'kafd.svg',
  amaala: 'amaala.svg',
  tahakom: 'tahakom.png',
  matarat: 'matarat.svg',
  roshn: 'roshn.svg',
  seven: 'seven.jpg',
  redsea: 'redsea.png',
  qiddiya: 'qiddiya.svg',
  nhc: 'nhc.png',
  chevron: 'chevron.svg',
  sinopec: 'sinopec.svg',
  albayroni: 'albayroni.jpg',
  advanced: 'advanced.png',
  aldrees: 'aldrees.jpg',
  alargan: 'alargan.png',
  aasia: 'aasia.png',
  snam: 'snam.png',
  extra: 'extra.svg',
};

export const CLIENT_LOGO_ASSETS: Record<string, string> = Object.fromEntries(
  Object.entries(CLIENT_LOGO_FILENAMES).map(([id, file]) => [id, resolveClientBundledOrPublic(file)])
);

const BUNDLED_CLIENT_ASSET_SET = new Set(Object.values(CLIENT_LOGO_ASSETS));

export const BUNDLED_SRC_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/hero_saudi_infrastructure_1796898633684.jpg': heroSaudiInfraImg,
  '/src/assets/images/steel_structure_erection_1796898631267.jpg': steelStructureImg,
  '/src/assets/images/mep_industrial_piping_1796898631817.jpg': mepIndustrialPipingImg,
  '/src/assets/images/security_ptz_surveillance_1796898632719.jpg': securityPtzSurveillanceImg,
  '/src/assets/images/heavy_earthwork_fleet_1796898633025.jpg': heavyEarthworkFleetImg,
  '/src/assets/images/industrial_logistics_complex_1796898634339.jpg': industrialLogisticsComplexImg,
};

export const LEGACY_IMAGE_REPLACEMENTS: Record<string, string> = {
  '/images/pdf_extracted/flate_507_480x640.png': securityPtzSurveillanceImg,
  '/images/pdf_extracted/flate_503_611x719.png': '/images/pdf_extracted/img_505_547x610.jpg',
  '/images/pdf_extracted/flate_504_499x714.png': securityPtzSurveillanceImg,
  '/images/pdf_extracted/flate_506_480x640.png': '/images/pdf_extracted/img_493_768x576.jpg',
  '/images/pdf_extracted/flate_397_1024x683.png': steelStructureImg,
  '/images/pdf_extracted/flate_394_723x457.png': mepIndustrialPipingImg,
  '/images/pdf_extracted/flate_395_677x506.png': steelStructureImg,
  '/images/pdf_extracted/flate_396_840x630.png': industrialLogisticsComplexImg,
  '/images/pdf_extracted/flate_405_1440x735.png': mepIndustrialPipingImg,
  '/images/pdf_extracted/flate_407_665x800.png': mepIndustrialPipingImg,
  '/images/pdf_extracted/flate_416_1078x704.png': heavyEarthworkFleetImg,
  '/images/pdf_extracted/img_406_1000x563.jpg': industrialLogisticsComplexImg,
};

const CLIENT_PATH_TO_ASSET: Record<string, string> = {};
for (const [id, filename] of Object.entries(CLIENT_LOGO_FILENAMES)) {
  const asset = resolveClientBundledOrPublic(filename);
  const stem = filename.replace(/\.(svg|png|jpe?g|webp)$/i, '');
  CLIENT_PATH_TO_ASSET[`/images/clients/${filename}`] = asset;
  CLIENT_PATH_TO_ASSET[`/src/assets/clients/${filename}`] = asset;
  for (const ext of ['png', 'jpg', 'jpeg', 'svg']) {
    CLIENT_PATH_TO_ASSET[`/images/clients/${id}.${ext}`] = asset;
    CLIENT_PATH_TO_ASSET[`/images/clients/${stem}.${ext}`] = asset;
  }
}

export const LEGACY_CLIENT_LOGO_REPLACEMENTS: Record<string, string> = CLIENT_PATH_TO_ASSET;

const PDF_SHOWCASE_FALLBACKS: Array<[string, string]> = [
  ['hero_saudi_infrastructure', '/images/pdf_extracted/img_158_3000x1688.jpg'],
  ['steel_structure_erection', '/images/pdf_extracted/img_702_2074x1556.jpg'],
  ['mep_industrial_piping', '/images/pdf_extracted/img_421_840x630.jpg'],
  ['security_ptz_surveillance', '/images/pdf_extracted/img_493_768x576.jpg'],
  ['heavy_earthwork_fleet', '/images/pdf_extracted/img_433_747x497.jpg'],
  ['industrial_logistics_complex', '/images/pdf_extracted/img_729_2818x1879.jpg'],
];

const normalizeLocalPath = (raw: string): string => {
  const trimmed = raw.trim();
  if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;
  const withoutQuery = trimmed.split(/[?#]/)[0];
  if (withoutQuery.startsWith('./')) return `/${withoutQuery.slice(2)}`;
  if (withoutQuery.startsWith('images/') || withoutQuery.startsWith('src/assets/')) {
    return `/${withoutQuery}`;
  }
  return withoutQuery;
};

export function resolveClientLogoUrl(url: string | undefined, clientId?: string): string {
  const cleanId = clientId?.trim().toLowerCase() || '';
  const canonicalAsset = cleanId ? CLIENT_LOGO_ASSETS[cleanId] : undefined;

  if (!url || !url.trim()) {
    return canonicalAsset || CLIENT_LOGO_ASSETS.aramco;
  }

  const trimmed = url.trim();
  if (/^(https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const normalized = normalizeLocalPath(trimmed);
  if (CLIENT_PATH_TO_ASSET[normalized]) {
    return CLIENT_PATH_TO_ASSET[normalized];
  }

  if (
    canonicalAsset &&
    (normalized.startsWith('/images/pdf_extracted/') ||
      normalized.startsWith('/images/clients/') ||
      normalized.startsWith('clients/'))
  ) {
    return canonicalAsset;
  }

  return trimmed;
}

export function getStorableClientLogoPath(url: string | undefined, clientId?: string): string {
  const trimmed = (url || '').trim();
  for (const [id, filename] of Object.entries(CLIENT_LOGO_FILENAMES)) {
    if (CLIENT_LOGO_ASSETS[id] === trimmed) {
      return `/images/clients/${filename}`;
    }
  }
  const cleanId = clientId?.trim().toLowerCase() || '';
  if (
    (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('/assets/')) &&
    cleanId &&
    CLIENT_LOGO_FILENAMES[cleanId]
  ) {
    return `/images/clients/${CLIENT_LOGO_FILENAMES[cleanId]}`;
  }
  return trimmed || '/images/clients/aramco.svg';
}

export function resolveMediaUrl(url: string | undefined, fallback = heroSaudiInfraImg): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  const normalized = normalizeLocalPath(trimmed);
  return (
    BUNDLED_SRC_ASSET_MAP[normalized] ||
    LEGACY_IMAGE_REPLACEMENTS[normalized] ||
    CLIENT_PATH_TO_ASSET[normalized] ||
    trimmed
  );
}

export function getFallbackMediaUrl(url: string, isLogo = false): string | null {
  if (!url) return null;
  if (
    isLogo ||
    url.includes('/images/clients/') ||
    BUNDLED_CLIENT_ASSET_SET.has(url) ||
    url.startsWith('data:image/svg+xml')
  ) {
    return null;
  }
  for (const [key, fallbackPath] of PDF_SHOWCASE_FALLBACKS) {
    if (url.includes(key)) {
      return fallbackPath;
    }
  }
  if (!url.includes('/images/pdf_extracted/')) {
    return '/images/pdf_extracted/img_158_3000x1688.jpg';
  }
  return null;
}
