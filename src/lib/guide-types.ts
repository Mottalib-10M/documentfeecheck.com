/**
 * One content page = ONE data file in `src/content/pages/`. It carries the text, the FAQ, the sources, the tool of
 * the page and the links; routes, menus, footer, sitemap, schemas and internal links read it.
 */
import type { SourceKey, Params } from './engine/params';
import type { Country, Jur } from './engine/index';

export type Lang = 'en';
export type Group = 'certs' | 'abroad' | 'name' | 'decl';
export interface FAQ { q: string; a: string }

/** Writing tools passed to the page text: internal links, amounts in the right currency, the engine. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  /** Amount in the currency of a country (£, €, CA$, A$, NZ$). */
  m: (n: number, c: Country, decimals?: number) => string;
  /** Amount in the currency of a province, state or nation. */
  mj: (n: number, j: Jur, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 to 60 characters, key term first (§11). */
  title: string;
  /** 150 to 160 characters. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Quotable block: ONE paragraph of at least 120 words (§21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  /** The tool of the page: a key of lib/mini-specs.ts. One question, one tool, on one page only (§9.3). */
  mini: string;
  /** Values the page gives to the tool (for example the country of a page about one country). */
  defaults?: Record<string, number>;
  locked?: string[];
  /** Page the tool links to once it has answered (the next step). */
  next: string;
  related: string[];
  sources: SourceKey[];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
