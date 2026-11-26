/**
 * Engine: official fees for certificates, apostilles, name changes, declarations, licences, land register and divorce
 * copies in the UK, Ireland, Canada, Australia and New Zealand. Every value comes from `data/params-2026.json`; nothing
 * is typed here. A jurisdiction whose official page we could not read returns `known: false` and the link, never a figure.
 */
import { P } from './params';

export type Country = 'uk' | 'ie' | 'ca' | 'au' | 'nz';
export const COUNTRIES: Country[] = ['uk', 'ie', 'ca', 'au', 'nz'];
export type Jur = keyof typeof P.jur;
export const JURS = Object.keys(P.jur) as Jur[];
export const countryOf = (j: Jur): Country => P.jur[j].country as Country;
export const jursOf = (c: Country): Jur[] => JURS.filter((j) => countryOf(j) === c);
export const jurName = (j: Jur) => P.jur[j].name;
export const COUNTRY_NAME = Object.fromEntries(COUNTRIES.map((c) => [c, P.countries[c].name])) as Record<Country, string>;
export const IN_NAME = Object.fromEntries(COUNTRIES.map((c) => [c, P.countries[c].inName])) as Record<Country, string>;

/** Amount in the currency of a country: £, €, CA$, A$, NZ$ (en-GB keeps the three dollars apart). */
export function money(n: number, c: Country, decimals?: number): string {
  const dec = decimals ?? (Number.isInteger(n) ? 0 : 2);
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: P.countries[c].cur, minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
}
export const moneyJ = (n: number, j: Jur, decimals?: number) => money(n, countryOf(j), decimals);

export interface Link { url: string; label: string }
const unreadLink = (key?: string): Link | null => (key ? ((P.unread as any)[key] as Link) : null);
export const sourceLink = (key?: string): Link | null => (key && (P.sources as any)[key] ? { url: (P.sources as any)[key].url, label: (P.sources as any)[key].label.en } : null);

/* ---------- Certificates: birth, marriage, death ---------- */
export type CertType = 'birth' | 'marriage' | 'death';
export interface CertEntry { fee: number; extra?: number; urgent?: number; urgentAdd?: number; long?: number; longUrgent?: number; noIndexAdd?: number; time?: string; urgentTime?: string; src: string; [k: string]: unknown }
/** The office's entry for one kind of certificate, or null when it was not read. */
export function certEntry(j: Jur, type: CertType): CertEntry | null {
  const c: any = (P.cert as any)[j];
  if (!c) return null;
  if (c[type] === null) return null;
  const e = c[type] ?? c.all;
  return e ? (e as CertEntry) : null;
}
export const certOffice = (j: Jur): string => (P.cert as any)[j].office;
export interface CertOpts { copies?: number; urgent?: boolean; long?: boolean; noIndex?: boolean }
export interface CertCost { known: boolean; office: string; link: Link | null; first: number; extraEach: number; total: number; copies: number; urgentApplied: boolean; urgentOffered: boolean; longApplied: boolean; longOffered: boolean; searchAdd: number; time: string; src: string }
export function certCost(j: Jur, type: CertType, o: CertOpts = {}): CertCost {
  const e = certEntry(j, type);
  const office = certOffice(j);
  const copies = Math.max(1, Math.min(20, Math.round(o.copies ?? 1)));
  if (!e) return { known: false, office, link: unreadLink((P.cert as any)[j].unread), first: 0, extraEach: 0, total: 0, copies, urgentApplied: false, urgentOffered: false, longApplied: false, longOffered: false, searchAdd: 0, time: '', src: '' };
  const longOffered = e.long != null;
  const longApplied = !!o.long && longOffered;
  const base = longApplied ? e.long! : e.fee;
  // Fast service: a total price per certificate (urgent, longUrgent) or a surcharge on the order (urgentAdd).
  const urgentTotal = longApplied ? e.longUrgent : e.urgent;
  const urgentOffered = urgentTotal != null || e.urgentAdd != null;
  const urgentApplied = !!o.urgent && urgentOffered;
  const first = urgentApplied ? (urgentTotal ?? base + e.urgentAdd!) : base;
  const extraEach = e.extra ?? (urgentApplied && urgentTotal != null ? urgentTotal : base);
  const searchAdd = o.noIndex && e.noIndexAdd && !urgentApplied ? e.noIndexAdd : 0;
  const total = first + (copies - 1) * extraEach + searchAdd;
  return { known: true, office, link: sourceLink(e.src), first, extraEach, total, copies, urgentApplied, urgentOffered, longApplied, longOffered, searchAdd, time: (urgentApplied ? e.urgentTime : e.time) ?? '', src: e.src };
}

/* ---------- Apostille and authentication ---------- */
export type ApService = 'paper' | 'e' | 'urgent';
export type ReturnTo = 'none' | 'uk' | 'europe' | 'world';
export interface ApOpts { docs?: number; service?: ApService; prov?: Jur; notarized?: boolean; returnTo?: ReturnTo; authentication?: boolean }
export interface ApCost { office: string; perDoc: number; docs: number; fees: number; courier: number; urgent: number; total: number; time: string | null; src: string; federal: boolean; serviceApplied: ApService }
/** The authority that issues the apostille for a Canadian province: its own office (AB, BC, ON, QC, SK) or Global Affairs Canada. */
export const caProvincial = (prov?: Jur) => (prov ? ((P.apostille.ca.provinces as any)[prov] ?? null) : null);
export function apostilleCost(c: Country, o: ApOpts = {}): ApCost {
  const docs = Math.max(1, Math.min(50, Math.round(o.docs ?? 1)));
  const a: any = P.apostille[c];
  let office: string = a.office, perDoc = 0, courier = 0, urgent = 0, time: string | null = a.time ?? null, src: string = a.src, federal = false, serviceApplied: ApService = 'paper';
  if (c === 'uk') {
    if (o.service === 'e') { perDoc = a.e; time = a.eTime; serviceApplied = 'e'; }
    else { perDoc = a.paper; courier = o.returnTo && o.returnTo !== 'none' ? a.courier[o.returnTo] : 0; }
  } else if (c === 'ca') {
    const p = caProvincial(o.prov);
    if (p) { office = p.office; perDoc = o.notarized ? p.notarized : p.official; time = p.time; src = p.src; }
    else { perDoc = a.fee; federal = true; }
  } else if (c === 'nz') {
    perDoc = o.authentication ? a.authentication : a.fee;
    if (o.service === 'urgent') { urgent = Math.ceil(docs / a.urgentMaxDocs) * a.urgentAdd; time = a.urgentTime; serviceApplied = 'urgent'; }
  } else perDoc = o.authentication && a.authentication != null ? a.authentication : a.fee;
  const fees = perDoc * docs;
  return { office, perDoc, docs, fees, courier, urgent, total: fees + courier + urgent, time, src, federal, serviceApplied };
}

/* ---------- Change of name ---------- */
export interface NameOpts { who?: 'adult' | 'child'; kids?: number; wantCert?: boolean; unenrolled?: boolean }
export interface NameCost { known: boolean; office: string; link: Link | null; fee: number; kids: number; kidsEach: number; kidsFee: number; familyRate: boolean; certIncluded: boolean | null; cert: number | null; certAdded: number; total: number; time: string; agentFee: boolean; src: string }
export const nameEntry = (j: Jur): any => { const e: any = (P.name as any)[j]; return e && e.adult != null ? e : null; };
export function nameCost(j: Jur, o: NameOpts = {}): NameCost {
  const raw: any = (P.name as any)[j];
  const e = nameEntry(j);
  const kids = Math.max(0, Math.min(10, Math.round(o.kids ?? 0)));
  if (!e) return { known: false, office: raw.office, link: unreadLink(raw.unread), fee: 0, kids, kidsEach: 0, kidsFee: 0, familyRate: false, certIncluded: null, cert: null, certAdded: 0, total: 0, time: '', agentFee: false, src: '' };
  const fee = o.unenrolled && e.unenrolled != null ? e.unenrolled : o.who === 'child' ? e.child : e.adult;
  // Each further person on the same application: the office's family rate when it publishes one, else a full fee.
  const rate = o.who === 'child' ? (e.extraChild ?? e.extraPerson) : (e.childWith ?? e.extraPerson);
  const familyRate = rate != null;
  const kidsEach = o.unenrolled && e.unenrolled != null ? e.unenrolled : (rate ?? e.child);
  const kidsFee = kids * kidsEach;
  const certAdded = o.wantCert && e.certIncluded === false && e.cert != null ? e.cert : 0;
  return { known: true, office: e.office, link: sourceLink(e.src), fee, kids, kidsEach, kidsFee, familyRate, certIncluded: e.certIncluded, cert: e.cert ?? null, certAdded, total: fee + kidsFee + certAdded, time: e.time, agentFee: !!e.agentFee, src: e.src };
}

/* ---------- Statutory declarations ---------- */
export type DeclKey = keyof typeof P.declaration & string;
export const DECL_KEYS = ['ew', 'sc', 'ni', 'ie', 'ca', 'au', 'nz'] as const;
export type Decl = (typeof DECL_KEYS)[number];
export interface DeclFee { regulated: boolean; total: number | null; declaration: number; exhibits: number; capped: boolean; who: string; country: Country }
export function declarationFee(k: Decl, people = 1, exhibits = 0): DeclFee {
  const d: any = (P.declaration as any)[k];
  const country: Country = k === 'ew' || k === 'sc' || k === 'ni' ? 'uk' : (k as Country);
  const n = Math.max(1, Math.min(10, Math.round(people))); const x = Math.max(0, Math.min(100, Math.round(exhibits)));
  if (!d.regulated) return { regulated: false, total: null, declaration: 0, exhibits: 0, capped: false, who: d.who, country };
  if (d.courtOffice != null) return { regulated: true, total: d.courtOffice, declaration: d.courtOffice, exhibits: 0, capped: false, who: d.who, country };
  const declaration = d.perPerson * (k === 'ew' ? n : 1);
  const rawEx = d.perExhibit * x;
  const ex = d.exhibitCap != null ? Math.min(d.exhibitCap, rawEx) : rawEx;
  return { regulated: true, total: declaration + ex, declaration, exhibits: ex, capped: ex < rawEx, who: d.who, country };
}

/* ---------- Name on a driving licence ---------- */
export type Lic = 'gb' | 'ni' | 'ie' | 'nz' | 'nsw' | 'qld' | 'ab';
export const LIC_KEYS: Lic[] = ['gb', 'ni', 'ie', 'nz', 'nsw', 'qld', 'ab'];
export const LIC_COUNTRY: Record<Lic, Country> = { gb: 'uk', ni: 'uk', ie: 'ie', nz: 'nz', nsw: 'au', qld: 'au', ab: 'ca' };
export interface LicCost { known: boolean; published: boolean; office: string; link: Link | null; total: number; how: string; time: string }
export function licenceCost(k: Lic, o: { photo?: boolean; lost?: boolean } = {}): LicCost {
  const l: any = (P.licence as any)[k];
  if (l.unread) return { known: false, published: false, office: l.office, link: unreadLink(l.unread), total: 0, how: '', time: '' };
  if (l.fee == null) return { known: true, published: false, office: l.office, link: sourceLink(l.src), total: 0, how: l.how ?? '', time: l.time ?? '' };
  const total = o.lost && l.lost != null ? l.lost : o.photo && l.newPhoto != null ? l.newPhoto : l.fee;
  return { known: true, published: true, office: l.office, link: sourceLink(l.src), total, how: l.how ?? '', time: l.time ?? '' };
}

/* ---------- Name on the land register (England and Wales read; Scotland and Northern Ireland not read) ---------- */
export function landCost(k: 'ew' | 'sc' | 'ni', copy = false) {
  const l: any = (P.land as any)[k];
  if (l.unread) return { known: false, office: l.office as string, link: unreadLink(l.unread), fee: 0, copy: 0, total: 0 };
  const c = copy ? l.registerCopy : 0;
  return { known: true, office: l.office as string, link: sourceLink(l.src), fee: l.fee as number, copy: c as number, total: (l.fee + c) as number };
}

/* ---------- Copy of a divorce order ---------- */
export type Div = keyof typeof P.divorce & string;
export const DIV_KEYS = ['ew', 'sc', 'ni', 'ie', 'on', 'bc', 'qc', 'au', 'nz'] as const;
export type DivKey = (typeof DIV_KEYS)[number];
export const DIV_COUNTRY: Record<DivKey, Country> = { ew: 'uk', sc: 'uk', ni: 'uk', ie: 'ie', on: 'ca', bc: 'ca', qc: 'ca', au: 'au', nz: 'nz' };
export interface DivCost { known: boolean; published: boolean; office: string; link: Link | null; total: number; search: boolean; time: string; caveat: string }
export function divorceCopy(k: DivKey, o: { caseKnown?: boolean; decades?: number; pages?: number; byMail?: boolean } = {}): DivCost {
  const d: any = (P.divorce as any)[k];
  if (d.unread) return { known: false, published: false, office: d.office, link: unreadLink(d.unread), total: 0, search: false, time: '', caveat: '' };
  const link = sourceLink(d.src);
  if (d.perPage != null) {
    const p = Math.max(1, Math.min(500, Math.round(o.pages ?? 1)));
    return { known: true, published: true, office: d.office, link, total: Math.min(p, 10) * d.perPage + Math.max(0, p - 10) * d.perPageAfter10, search: false, time: '', caveat: '' };
  }
  if (d.copy == null) return { known: true, published: false, office: d.office, link, total: 0, search: false, time: '', caveat: '' };
  if (d.searchPer10Years != null && o.caseKnown === false) {
    const n = Math.max(1, Math.min(10, Math.round(o.decades ?? 1)));
    return { known: true, published: true, office: d.office, link, total: n * d.searchPer10Years, search: true, time: d.searchTime, caveat: '' };
  }
  return { known: true, published: true, office: d.office, link, total: o.byMail && d.byMail != null ? d.byMail : d.copy, search: false, time: d.time ?? '', caveat: d.caveat ?? '' };
}

/** British birth certificate with a paper apostille and its return (the site's example: born in England, wedding in Spain). */
export function ukBirthApostille(nation: 'ew' | 'sc' | 'ni', o: { urgent?: boolean; returnTo?: ReturnTo } = {}) {
  const cert = certCost(nation, 'birth', { urgent: o.urgent });
  const ap = apostilleCost('uk', { docs: 1, service: 'paper', returnTo: o.returnTo ?? 'uk' });
  return { cert, ap, total: cert.total + ap.total };
}
