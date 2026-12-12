import map from './pagemap.json';

export type PageDef = { id: string; route: string; cat: string };
export const pageDefs: PageDef[] = map.map(({ id, route, cat }) => ({ id, route, cat }));

/** Find the design-pack page for a URL path (without locale). `:param` segments match anything. */
export function matchPage(path: string): PageDef | undefined {
  const parts = path.split('/').filter(Boolean);
  const ok = (d: PageDef) => {
    const dp = d.route.split('/').filter(Boolean);
    return dp.length === parts.length && dp.every((seg, i) => seg.startsWith(':') || seg === parts[i]);
  };
  return pageDefs.find((d) => d.route === '/' + parts.join('/')) ?? pageDefs.find(ok);
}
