import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Find a document fee', method: 'Method and sources', about: 'About', widget: 'Embed the fee finder', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Short labels for the top menu (the header must fit at 1,024 px); one line under each says the reader's situation. */
const GROUP_LABEL: Record<Group, string> = { certs: 'Certificates', abroad: 'Use abroad', name: 'Name change', decl: 'Declarations' };
const GROUP_SUB: Record<Group, string> = { certs: 'I need a copy of a certificate or court order', abroad: 'My document is going to another country', name: 'I am changing my name, or already have', decl: 'I was asked for a statutory declaration' };
const GROUP_FULL: Record<Group, string> = { certs: 'Copies of certificates', abroad: 'Apostille and certified copies', name: 'Changing your name', decl: 'Statutory declarations' };
export const label = (id: string, _lang: Locale) => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, court = true): Array<NavCategory & { sub?: string }> => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_FULL)[g], ...(court ? { sub: GROUP_SUB[g] } : {}), links: inGroup(g, lang) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang, false), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
