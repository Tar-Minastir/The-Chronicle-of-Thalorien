/**
 * Milestone 2D: illustrated regions and their reference package. The committed manifest and guide
 * images must agree with the live geography data, so stale guides are caught when the data changes.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ATLAS_FEATURES, emptyAtlasEdits, resolveFeatures } from '../src/atlas/geography';
import { ART_REGIONS, inRegion, regionPixelSize, regionPixelToWorld, regionSize, worldToRegionPixel } from '../src/atlas/regions';
import { GAZETTEER } from '../src/campaign/gazetteer';
import { buildManifest, featuresInRegion, gazetteerPlaces, pngSize } from '../scripts/regionGuide';

const features = resolveFeatures(emptyAtlasEdits(), true);

describe('region registry', () => {
  it('keeps every region inside the world, at one shared illustration scale', () => {
    for (const r of ART_REGIONS) {
      expect(r.bounds.x0).toBeGreaterThanOrEqual(0);
      expect(r.bounds.y0).toBeGreaterThanOrEqual(0);
      expect(r.bounds.x1).toBeLessThanOrEqual(1000);
      expect(r.bounds.y1).toBeLessThanOrEqual(1000);
      expect(r.pxPerUnit).toBe(ART_REGIONS[0].pxPerUnit);
      expect(regionSize(r).width).toBeGreaterThan(r.feather * 4);
    }
  });

  it('covers the whole world square, centre painting drawn last', () => {
    for (let x = 0; x <= 1000; x += 10) for (let y = 0; y <= 1000; y += 10) {
      expect(ART_REGIONS.some((r) => inRegion(r, x, y)), `uncovered ${x},${y}`).toBe(true);
    }
    expect(ART_REGIONS[ART_REGIONS.length - 1].id).toBe('uchkeken-region');
  });

  it('overlaps every pair of touching regions by at least two feathers, so seams cross-fade', () => {
    for (const a of ART_REGIONS) for (const b of ART_REGIONS) {
      if (a === b) continue;
      const w = Math.min(a.bounds.x1, b.bounds.x1) - Math.max(a.bounds.x0, b.bounds.x0);
      const h = Math.min(a.bounds.y1, b.bounds.y1) - Math.max(a.bounds.y0, b.bounds.y0);
      if (w > 0 && h > 0) expect(Math.min(w, h), `${a.id} / ${b.id}`).toBeGreaterThanOrEqual(2 * Math.max(a.feather, b.feather));
    }
  });

  it('maps world to pixel and back exactly', () => {
    const r = ART_REGIONS.find((x) => x.id === 'uchkeken-region')!;
    expect(worldToRegionPixel(r, r.bounds.x0, r.bounds.y0)).toEqual([0, 0]);
    expect(worldToRegionPixel(r, r.bounds.x1, r.bounds.y1)).toEqual([regionPixelSize(r).width, regionPixelSize(r).height]);
    const [px, py] = worldToRegionPixel(r, 520, 640);
    expect(regionPixelToWorld(r, px, py)).toEqual([520, 640]);
  });
});

describe('Uchkeken region reference package', () => {
  const region = ART_REGIONS.find((r) => r.id === 'uchkeken-region')!;
  const dir = join(process.cwd(), 'artwork-guides', region.id);
  const saved = JSON.parse(readFileSync(join(dir, 'region-manifest.json'), 'utf8'));
  const fresh = JSON.parse(JSON.stringify(buildManifest(region, gazetteerPlaces(), features)));

  it('contains the places the brief names, where the gazetteer puts them', () => {
    for (const slug of ['uchkeken', 'heart-of-uchkeken', 'elendrath', 'harrowmere', 'dun-ommar']) {
      const g = GAZETTEER.find((e) => e.id === slug)!;
      expect(inRegion(region, g.at[0], g.at[1])).toBe(true);
      const a = saved.anchors.find((x: { id: string }) => x.id === `location:${slug}`);
      expect(a.world).toEqual(g.at);
      expect(a.pixel).toEqual(worldToRegionPixel(region, g.at[0], g.at[1]));
      expect(a.canon).toBe('confirmed-canon');
    }
  });

  it('matches the current geography data (re-run `npm run art:guides` if this fails)', () => {
    const geometry = (m: typeof saved) => ({
      bounds: m.bounds, image: m.image, transform: m.transform,
      anchors: m.anchors.map((a: { id: string; world: number[]; pixel: number[] }) => [a.id, a.world, a.pixel]),
      terrainRegions: m.terrainRegions, ridgelines: m.ridgelines, rivers: m.rivers, lakes: m.lakes, roads: m.roads,
      pointFeatures: m.pointFeatures, proposedAdditions: m.proposedAdditions,
    });
    expect(geometry(saved)).toEqual(geometry(fresh));
  });

  it('keeps the three canon categories apart', () => {
    const proposed = featuresInRegion(region, [...ATLAS_FEATURES]).filter((f) => f.status === 'proposed').map((f) => f.id);
    expect(saved.proposedAdditions).toEqual(proposed);
    const all = [...saved.terrainRegions, ...saved.ridgelines, ...saved.rivers, ...saved.lakes, ...saved.roads, ...saved.pointFeatures];
    for (const f of all) {
      expect(f.canon).toBe(proposed.includes(f.id) ? 'proposed-atlas-addition' : 'atlas-interpretation');
      if (f.canon === 'atlas-interpretation') expect(Array.isArray(f.basisQuotes)).toBe(true);
    }
    expect(all.some((f) => f.canon === 'confirmed-canon')).toBe(false);
  });

  it('has both guide images at the manifest size', () => {
    for (const file of ['geography-guide.png', 'artwork-guide.png']) {
      expect(pngSize(readFileSync(join(dir, file)))).toEqual({ width: saved.image.width, height: saved.image.height });
    }
    expect(saved.image).toMatchObject(regionPixelSize(region));
  });
});

describe.each(ART_REGIONS.map((r) => [r.id, r] as const))('%s reference package', (_id, region) => {
  const dir = join(process.cwd(), 'artwork-guides', region.id);
  const saved = JSON.parse(readFileSync(join(dir, 'region-manifest.json'), 'utf8'));
  const fresh = JSON.parse(JSON.stringify(buildManifest(region, gazetteerPlaces(), features)));

  it('is current (re-run `npm run art:guides` if this fails) and its images match the manifest size', () => {
    expect(saved.bounds).toEqual(fresh.bounds);
    expect(saved.anchors.map((a: { id: string; world: number[] }) => [a.id, a.world])).toEqual(fresh.anchors.map((a: { id: string; world: number[] }) => [a.id, a.world]));
    expect(saved.proposedAdditions).toEqual(fresh.proposedAdditions);
    for (const file of ['geography-guide.png', 'artwork-guide.png']) {
      expect(pngSize(readFileSync(join(dir, file)))).toEqual(regionPixelSize(region));
    }
  });
});
