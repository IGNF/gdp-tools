import Feature from 'ol/Feature';
import type Geometry from 'ol/geom/Geometry';

import type { GeodesyCatalog } from '../catalog/geodesyCatalog';
import type { GeodesyAnnexLayerDefinition } from '../constants/annex';
import { fetchWithTimeout } from '../utils/fetchWithTimeout';
import { parseGeodesyGdpRgp2 } from './parseGeodesyGdpRgp2';

const annexLoadCache = new Map<string, Promise<Feature<Geometry>[]>>();
const annexLoadTimestamps = new Map<string, number>();

function buildAnnexCacheKey(
  definition: GeodesyAnnexLayerDefinition,
  dataProjection: string,
): string {
  return `${definition.url}|${definition.format}|${dataProjection}`;
}

function resolveAnnexCacheKey(
  definition: GeodesyAnnexLayerDefinition,
  catalog?: GeodesyCatalog,
): string {
  const dataProjection = catalog?.wfsDataProjection ?? 'EPSG:4326';
  return buildAnnexCacheKey(definition, dataProjection);
}

/** Vide le cache mémoire des flux annexes (tout ou une définition précise). */
export function clearGeodesyAnnexFeaturesCache(
  definition?: GeodesyAnnexLayerDefinition,
  catalog?: GeodesyCatalog,
): void {
  if (!definition) {
    annexLoadCache.clear();
    annexLoadTimestamps.clear();
    return;
  }

  const cacheKey = resolveAnnexCacheKey(definition, catalog);
  annexLoadCache.delete(cacheKey);
  annexLoadTimestamps.delete(cacheKey);
}

/** Date du dernier chargement réussi d’un flux annexe (null si jamais chargé). */
export function getGeodesyAnnexFeaturesLastLoadedAt(
  options: Pick<LoadGeodesyAnnexFeaturesOptions, 'definition' | 'catalog'>,
): Date | null {
  const cacheKey = resolveAnnexCacheKey(options.definition, options.catalog);
  const timestamp = annexLoadTimestamps.get(cacheKey);
  return timestamp !== undefined ? new Date(timestamp) : null;
}

export interface LoadGeodesyAnnexFeaturesOptions {
  catalog?: GeodesyCatalog;
  definition: GeodesyAnnexLayerDefinition;
}

function parseAnnexPayload(
  definition: GeodesyAnnexLayerDefinition,
  payload: string,
  dataProjection: string,
): Feature<Geometry>[] {
  switch (definition.format) {
    case 'gdp-rgp2':
      return parseGeodesyGdpRgp2(payload, { dataProjection });
    default:
      return [];
  }
}

async function fetchAnnexPayload(url: string): Promise<string> {
  // `no-cache` : le serveur annonce un `max-age` de 21 jours sur ces fichiers, que le cache HTTP
  // du navigateur / WebView servirait tel quel. On force une revalidation à chaque requête :
  // réponse 304 légère (via ETag) si le fichier n'a pas changé, sinon nouveau contenu.
  const response = await fetchWithTimeout(url, { credentials: 'omit', cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`[gdp-tools] Annex fetch failed (${response.status}) for ${url}`);
  }

  return response.text();
}

/** Charge les entités d’un flux annexe (mise en cache par URL). */
export async function loadGeodesyAnnexFeatures(
  options: LoadGeodesyAnnexFeaturesOptions,
): Promise<Feature<Geometry>[]> {
  const { definition, catalog } = options;
  const cacheKey = resolveAnnexCacheKey(definition, catalog);

  let pending = annexLoadCache.get(cacheKey);
  if (!pending) {
    pending = fetchAnnexPayload(definition.url)
      .then((payload) => parseAnnexPayload(definition, payload, catalog?.wfsDataProjection ?? 'EPSG:4326'))
      .then((features) => {
        annexLoadTimestamps.set(cacheKey, Date.now());
        return features;
      });
    annexLoadCache.set(cacheKey, pending);
  }

  return pending;
}
