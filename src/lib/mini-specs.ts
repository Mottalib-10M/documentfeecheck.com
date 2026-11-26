/** Tools of the site (RECETTE §9.3): one question per page, one tool per question. Every figure comes from the engine
 *  (lib/engine/index.ts) and params-2026.json, never a second calculation. An office whose page we could not read
 *  gets no figure: the tool says so and links to the office. */
import type { MiniInput, MiniOut, MiniSpec } from './mini-types';
import P from '../data/params-2026.json';
import { displayDate } from './format';
import {
  COUNTRIES, COUNTRY_NAME, IN_NAME, JURS, jursOf, jurName, countryOf, money, moneyJ, sourceLink,
  certCost, certEntry, apostilleCost, caProvincial, nameCost, nameEntry, declarationFee, DECL_KEYS, licenceCost, LIC_KEYS, LIC_COUNTRY,
  landCost, divorceCopy, DIV_KEYS, DIV_COUNTRY, ukBirthApostille,
  type Country, type Jur, type CertType, type Link, type ReturnTo,
} from './engine/index';

/** The one example of the whole site (params `exemple`): one document, no exhibit, no child added, one decade, five pages. */
const EX = P.exemple.valeurs;
const READ_ON = displayDate(P.retrieved_at, 'en-GB');
type V = Record<string, number>;

/* ---------- Shared fields: country in buttons (never preset), then nation, province or state ---------- */
export const cNo = (c: Country) => COUNTRIES.indexOf(c) + 1;
export const jNo = (j: Jur) => JURS.indexOf(j) + 1;
const opt = (value: number, label: string) => ({ value: String(value), label });
const COUNTRY = (label = 'Country that issued the document'): MiniInput => ({ id: 'c', label, def: 0, choisir: 'Choose the country', options: COUNTRIES.map((c) => opt(cNo(c), COUNTRY_NAME[c])), remember: 'dfc-pays' });
const SUB_TXT = { uk: ['ju', 'Part of the United Kingdom', 'Choose the part of the UK'], ca: ['jc', 'Province or territory', 'Choose the province or territory'], au: ['ja', 'State or territory', 'Choose the state or territory'] } as const;
const SUB = (c: 'uk' | 'ca' | 'au', when: (v: V) => boolean = () => true): MiniInput => {
  const [id, label, choisir] = SUB_TXT[c]; const list = jursOf(c);
  return { id, label, def: 0, choisir, options: list.map((j) => opt(jNo(j), jurName(j))), rapides: list.slice(0, 3).map((j) => String(jNo(j))), showIf: (v) => v.c === cNo(c) && when(v), remember: `dfc-${c}` };
};
const PLACE = (when?: (v: V) => boolean): MiniInput[] => [SUB('uk', when), SUB('ca', when), SUB('au', when)];
const country = (v: V): Country => COUNTRIES[Math.round(v.c) - 1];
/** The nation, province or state chosen; Ireland and New Zealand have a single office. */
const pickJ = (v: V): Jur => { const c = country(v); return c === 'ie' ? 'ie' : c === 'nz' ? 'nz' : JURS[Math.round(c === 'uk' ? v.ju : c === 'ca' ? v.jc : v.ja) - 1]; };
const placeName = (v: V): string => { const j = v.c ? pickJ(v) : undefined; return j ? jurName(j) : IN_NAME[country(v)]; };
const YN = (id: string, label: string, extra: Partial<MiniInput> = {}): MiniInput => ({ id, label, def: 1, options: [opt(1, 'No'), opt(2, 'Yes')], ...extra });
const NUM = (id: string, label: string, def: number, unit: string, max: number, extra: Partial<MiniInput> = {}): MiniInput => ({ id, label, def, unit, max, ...extra });
const fee0 = (n: number, c: Country) => (n === 0 ? 'No fee' : money(n, c));
const srcName = (...keys: Array<string | undefined>) => [...new Set(keys.filter(Boolean).map((k) => sourceLink(k)?.label).filter(Boolean))].join(' · ');
const goTo = (l: Link | null): [string, string] | undefined => (l ? [`Open the official page: ${l.label} →`, l.url] : undefined);

/** An office whose page we could not read: no figure, the reason, the link. */
const notRead = (office: string, link: Link | null): MiniOut => ({
  head: [office, 'Not verified'], vide: true,
  alert: 'Amount not read on the office’s own page: we show no figure.',
  rows: [['Why', `On ${READ_ON} we could not read this amount on the office’s own page (the page was blocked, timed out or gave no amount); a figure copied from another site could be out of date.`]],
  go: goTo(link),
});
/** An office that publishes no amount on the page we read. */
const notPublished = (office: string, how: string, link: Link | null): MiniOut => ({
  head: [office, 'Not published'], vide: true,
  alert: 'The office gives no amount on the page we read: ask it before you pay anyone.',
  rows: how ? [['What the office says', how]] : [],
  go: goTo(link),
});

/* ---------- Certificates ---------- */
const CERT_WORD: Record<CertType, string> = { birth: 'birth', marriage: 'marriage', death: 'death' };
const LONG_LABEL: Record<CertType, string> = { birth: 'Long form or certified copy of the registration', marriage: 'Certified copy of the registration', death: 'Certified copy of the registration' };
const hasLong = (t: CertType) => (v: V) => !!v.c && !!pickJSafe(v) && certEntry(pickJSafe(v)!, t)?.long != null;
const hasUrgent = (t: CertType) => (v: V) => { const j = pickJSafe(v); if (!j) return false; const e = certEntry(j, t); return !!e && (e.urgent != null || e.urgentAdd != null); };
function pickJSafe(v: V): Jur | null { if (!v.c) return null; const j = pickJ(v); return j ?? null; }
const SCOT_ALERT = `Two official pages, two prices: National Records of Scotland shows ${moneyJ(P.cert.sc.all.fee, 'sc')} (page updated ${displayDate(P.sources.nrsOrder.published, 'en-GB')}), ScotlandsPeople, the site it sends online orders to, shows ${moneyJ(P.cert.sc.alt.fee, 'sc')}. Postage is added at checkout.`;
function certOut(t: CertType, v: V, copies = 1): MiniOut {
  const j = pickJ(v);
  const r = certCost(j, t, { copies, urgent: v.u === 2, long: v.f === 2, noIndex: v.i === 2 });
  if (!r.known) return notRead(`${r.office}: ${CERT_WORD[t]} certificate`, r.link);
  const raw: any = (P.cert as any)[j];
  const rows: Array<[string, string]> = [];
  if (copies > 1) rows.push(...(r.first === r.extraEach ? [['Each copy', moneyJ(r.first, j)]] : [['First copy', moneyJ(r.first, j)], ['Each further copy', moneyJ(r.extraEach, j)]]) as Array<[string, string]>);
  if (r.searchAdd) rows.push(['Search without a GRO index reference', moneyJ(r.searchAdd, j)]);
  rows.push(['Office', r.office], ['When', r.time || 'No time stated by the office']);
  if (j === 'sc') rows.push(['First copy on ScotlandsPeople', moneyJ(P.cert.sc.alt.fee, 'sc')]);
  if (j === 'nl') rows.push(['Ordered by post or in person', moneyJ(P.cert.nl.all.feeOffline, 'nl')]);
  const alert = j === 'sc' ? SCOT_ALERT
    : raw.agentFee ? 'Government fee only: the registry agent you must go through adds its own fee, which is not capped.'
    : t === 'death' && raw.deathFreeFirstYear ? 'No fee for a death certificate issued within the first year after the death.'
    : v.u === 2 && !r.urgentApplied ? 'This office sells no faster service at a published price: the standard price is shown.'
    : r.urgentApplied && copies > 1 && raw.all?.extra != null ? 'The office prices one fast certificate; further copies are counted here at its price for extra copies. Confirm it in the basket.'
    : undefined;
  const what = `${copies > 1 ? `${copies} ${CERT_WORD[t]} certificates` : `One ${CERT_WORD[t]} certificate`}, ${jurName(j)}`;
  return { head: [what, moneyJ(r.total, j)], rows, alert, go: goTo(r.link), sources: `${srcName(r.src, j === 'sc' ? 'spOrder' : undefined)}, read on ${READ_ON}.` };
}
const certInputs = (t: CertType, more: MiniInput[] = []): MiniInput[] => [
  COUNTRY(t === 'birth' ? 'Country of birth' : t === 'marriage' ? 'Country of the marriage' : 'Country where the death was registered'), ...PLACE(), ...more,
  { id: 'f', label: 'Format', def: 1, options: [opt(1, 'Standard certificate'), opt(2, LONG_LABEL[t])], showIf: hasLong(t) },
  { id: 'u', label: 'Service', def: 1, options: [opt(1, 'Standard'), opt(2, 'Fast service')], showIf: hasUrgent(t) },
];

/* ---------- Apostille ---------- */
const RETURN: ReturnTo[] = ['uk', 'europe', 'world'];
const E_ALERT = 'No e-Apostille for birth, death, marriage, civil partnership or adoption certificates, or any other General Register Office document: those need the paper service.';
const docsWord = (n: number) => (n === 1 ? 'One apostille' : `${n} apostilles`);

/* ---------- Statutory declarations ---------- */
const DECL_NAME: Record<(typeof DECL_KEYS)[number], string> = { ew: 'England and Wales', sc: 'Scotland', ni: 'Northern Ireland', ie: 'Ireland', ca: 'Canada', au: 'Australia', nz: 'New Zealand' };
const LIC_NAME: Record<(typeof LIC_KEYS)[number], string> = { gb: 'Great Britain (DVLA)', ni: 'Northern Ireland (DVA)', ie: 'Ireland (NDLS)', nz: 'New Zealand', nsw: 'New South Wales', qld: 'Queensland', ab: 'Alberta' };
const DIV_NAME: Record<(typeof DIV_KEYS)[number], string> = { ew: 'England and Wales', sc: 'Scotland', ni: 'Northern Ireland', ie: 'Ireland', on: 'Ontario', bc: 'British Columbia', qc: 'Quebec', au: 'Australia', nz: 'New Zealand' };
const listField = (id: string, label: string, choisir: string, names: string[], rapides: number[] = [1, 2, 3]): MiniInput => ({ id, label, def: 0, choisir, options: names.map((n, i) => opt(i + 1, n)), rapides: rapides.map(String) });

const TASKS: Array<[string, string, string]> = [['birth', 'Birth certificate', '/en/replacement-birth-certificate/'], ['marriage', 'Marriage certificate', '/en/marriage-certificate/'], ['death', 'Death certificate', '/en/death-certificate/'], ['apostille', 'Apostille', '/en/apostille/'], ['name', 'Change of name', '/en/change-of-name/']];

const SPECS: Record<string, () => MiniSpec> = {
  /** Home: which office, what fee, how long, for the five most common requests. */
  hub: () => ({
    title: 'Find the official fee for your document', cta: '',
    inputs: [COUNTRY(), ...PLACE((v) => v.t !== 4 || v.c === cNo('ca')), { id: 't', label: 'What you need', def: 0, choisir: 'Choose what you need', options: TASKS.map(([, l], i) => opt(i + 1, l)) }],
    exemple: (v) => `Example for one ${TASKS[v.t - 1][1].toLowerCase()}, standard service, in ${IN_NAME[country(v)]}`,
    run: (v) => {
      const [kind, label, path] = TASKS[Math.round(v.t) - 1]; const c = country(v); const go: [string, string] = [`${label}: every option and the steps →`, path];
      if (kind === 'apostille') {
        const r = apostilleCost(c, { docs: 1, prov: c === 'ca' ? pickJ(v) : undefined });
        return { head: [`One apostille, ${r.office}`, fee0(r.total, c)], rows: [['When', r.time ?? 'No time published by the office']], go, sources: `${srcName(r.src)}, read on ${READ_ON}.` };
      }
      const j = pickJ(v);
      if (kind === 'name') {
        const r = nameCost(j, {});
        if (!r.known) return { ...notRead(`${r.office}: change of name`, r.link) };
        return { head: [`Change of name for one adult, ${jurName(j)}`, moneyJ(r.total, j)], rows: [['Office', r.office], ['Certificate', r.certIncluded ? 'Included' : r.certIncluded === false && r.cert != null ? `Not included: ${moneyJ(r.cert, j)} more` : 'Not stated by the office'], ['When', r.time]], go, sources: `${srcName(r.src)}, read on ${READ_ON}.` };
      }
      return { ...certOut(kind as CertType, { ...v, f: 1, u: 1, i: 1 }), go };
    },
  }),

  birth: () => ({
    title: 'Replacement birth certificate: fee and time', cta: 'Need it for another country? Add the apostille',
    inputs: certInputs('birth', [YN('i', 'Do you have the index reference of the birth entry (GRO index)?', { def: 1, options: [opt(1, 'Yes'), opt(2, 'No')], showIf: (v) => v.c === cNo('uk') && v.ju === jNo('ew') && v.u !== 2 })]),
    exemple: (v) => `Example for one standard birth certificate from ${placeName(v)}`,
    run: (v) => certOut('birth', v),
  }),
  marriage: () => ({
    title: 'Copy of a marriage certificate: fee and time', cta: 'Changing your name after the wedding?',
    inputs: certInputs('marriage'),
    exemple: (v) => `Example for one standard marriage certificate from ${placeName(v)}`,
    run: (v) => certOut('marriage', v),
  }),
  death: () => ({
    title: 'Certified copies of a death certificate: total', cta: 'One of the copies is going abroad? See the apostille',
    inputs: [COUNTRY('Country where the death was registered'), ...PLACE(), NUM('n', 'Certified copies you need', EX.n, 'copies', 20), { id: 'u', label: 'Service', def: 1, options: [opt(1, 'Standard'), opt(2, 'Fast service')], showIf: hasUrgent('death') }],
    exemple: (v) => `Example for ${Math.round(v.n) === 1 ? 'one certified copy' : `${Math.round(v.n)} certified copies`}, standard service, ${placeName(v)}`,
    run: (v) => certOut('death', { ...v, f: 1 }, Math.max(1, Math.round(v.n || 1))),
  }),

  apostille: () => ({
    title: 'Apostille: official fee and time', cta: 'Not sure an apostille is enough for your destination?',
    inputs: [COUNTRY(), SUB('ca'), NUM('n', 'Documents to apostille', EX.n, 'documents', 50),
      { id: 'su', label: 'Service', def: 1, options: [opt(1, 'Paper apostille'), opt(2, 'e-Apostille (digitally signed documents)')], showIf: (v) => v.c === cNo('uk') },
      { id: 'r', label: 'Return of the documents', def: 1, options: [opt(1, 'Courier to a UK address'), opt(2, 'Courier to Europe'), opt(3, 'Courier to the rest of the world')], showIf: (v) => v.c === cNo('uk') && v.su !== 2 },
      { id: 'nt', label: 'Kind of document', def: 1, options: [opt(1, 'Ontario government, court or degree document'), opt(2, 'Notarized document')], showIf: (v) => v.c === cNo('ca') && v.jc === jNo('on') },
      { id: 'sn', label: 'Service', def: 1, options: [opt(1, 'Standard'), opt(2, 'Urgent')], showIf: (v) => v.c === cNo('nz') }],
    exemple: (v) => `Example for ${Math.round(v.n) === 1 ? 'one document' : `${Math.round(v.n)} documents`} issued in ${IN_NAME[country(v)]}, standard service`,
    run: (v) => {
      const c = country(v); const n = Math.max(1, Math.round(v.n || 1));
      const r = apostilleCost(c, { docs: n, service: c === 'uk' && v.su === 2 ? 'e' : c === 'nz' && v.sn === 2 ? 'urgent' : 'paper', prov: c === 'ca' ? pickJ(v) : undefined, notarized: v.nt === 2, returnTo: c === 'uk' ? RETURN[Math.round(v.r) - 1] : 'none' });
      const rows: Array<[string, string]> = [['Per document', fee0(r.perDoc, c)]];
      if (r.courier) rows.push(['Courier, per 1.5 kg parcel', money(r.courier, c)]);
      if (r.urgent) rows.push([`Urgent service (covers up to ${P.apostille.nz.urgentMaxDocs} documents)`, money(r.urgent, c)]);
      rows.push(['Office', r.office], ['When', r.time ?? 'No processing time published by the office']);
      if (c === 'ie') rows.push(['At the counter', P.apostille.ie.counterTime]);
      const alert = c === 'uk' && r.serviceApplied === 'e' ? E_ALERT
        : r.federal ? 'Global Affairs Canada charges nothing and offers no faster service. Documents issued or notarized in Alberta, British Columbia, Ontario, Quebec or Saskatchewan go to the province instead.'
        : c === 'ie' ? 'Return postage is included in the fee, to Irish and overseas addresses.'
        : c === 'uk' ? 'If the document cannot be legalised, the fee is not refunded.' : undefined;
      return { head: [`${docsWord(n)}, ${IN_NAME[c]}`, fee0(r.total, c)], rows, alert, sources: `${srcName(r.src, c === 'ca' && r.federal ? 'gacTime' : c === 'nz' ? 'nzOverseas' : undefined)}, read on ${READ_ON}.` };
    },
  }),

  legalise: () => ({
    title: 'Apostille or full legalisation: your route', cta: 'Apostille fees and times in detail',
    inputs: [COUNTRY(), SUB('ca'),
      { id: 'h', label: 'Is the destination country a party to the Apostille Convention?', def: 1, options: [opt(1, 'Yes, it is on the official list of member countries'), opt(2, 'No, it is not on the list')] },
      NUM('n', 'Documents', EX.n, 'documents', 50)],
    exemple: (v) => `Example for ${Math.round(v.n) === 1 ? 'one document' : `${Math.round(v.n)} documents`} issued in ${IN_NAME[country(v)]} for Spain, a party to the Convention`,
    run: (v) => {
      const c = country(v); const n = Math.max(1, Math.round(v.n || 1)); const member = v.h !== 2;
      const r = apostilleCost(c, { docs: n, prov: c === 'ca' ? pickJ(v) : undefined, authentication: !member, returnTo: 'none' });
      const step1 = `${r.office}: ${fee0(r.fees, c)}${c === 'uk' ? ', plus courier or postage' : ''}`;
      return member
        ? { verdict: true, head: ['Your route', 'Apostille only'], rows: [['Step 1: the apostille', step1], ['Step 2', 'Nothing more: between parties to the Convention the apostille replaces consular legalisation']], note: 'A photocopy or a private document may have to be certified by a notary first; the notary sets the fee.', sources: `${srcName(r.src, 'hcch')}, read on ${READ_ON}.` }
        : { verdict: true, head: ['Your route', 'Two steps'], rows: [['Step 1: authentication by your own state', step1], ['Step 2: the embassy or consulate of the destination country', 'It legalises the document and sets its own fee: ask it']], alert: 'Check the embassy’s rules before step 1: some ask for a translation or a notary first.', sources: `${srcName(r.src, 'hcch')}, read on ${READ_ON}.` };
    },
  }),

  ukbirth: () => ({
    title: 'British birth certificate with apostille: the total', cta: 'Other documents or other countries: all apostille fees',
    inputs: [{ ...SUB('uk'), label: 'Where the birth was registered', showIf: undefined },
      { id: 'u', label: 'Certificate service', def: 1, options: [opt(1, 'Standard'), opt(2, 'Priority')], showIf: (v) => !!v.ju && v.ju !== jNo('sc') },
      { id: 'r', label: 'Where the Foreign Office posts it back to you', def: 2, options: [opt(1, 'A UK address'), opt(2, 'Europe'), opt(3, 'Rest of the world')] }],
    exemple: () => 'Example for a birth certificate sent to Spain for a wedding, standard service',
    run: (v) => {
      const nation = JURS[Math.round(v.ju) - 1] as 'ew' | 'sc' | 'ni';
      const r = ukBirthApostille(nation, { urgent: v.u === 2, returnTo: RETURN[Math.round(v.r) - 1] });
      return { head: [`Certificate, apostille and courier, ${jurName(nation)}`, money(r.total, 'uk')],
        rows: [[`Certificate from ${r.cert.office}`, money(r.cert.total, 'uk')], ['Paper apostille, Legalisation Office (FCDO)', money(r.ap.fees, 'uk')], ['Return courier, per 1.5 kg parcel', money(r.ap.courier, 'uk')], ['Certificate', r.cert.time], ['Apostille', r.ap.time ?? '']],
        alert: nation === 'sc' ? SCOT_ALERT : 'Paper service only: the Foreign, Commonwealth and Development Office (FCDO) issues no electronic apostille for a birth certificate.',
        sources: `${srcName(r.cert.src, 'fcdo')}, read on ${READ_ON}.` };
    },
  }),

  passport: () => ({
    title: 'Certified copy of a passport: who signs, what is official', cta: 'Other documents: who can certify a copy',
    inputs: [COUNTRY('Country you are in'), SUB('ca', (v) => v.a === 2),
      { id: 'a', label: 'Where the copy will be used', def: 0, choisir: 'Choose where the copy will be used', options: [opt(1, 'In the same country (bank, employer, landlord)'), opt(2, 'In another country')] },
      { id: 'h', label: 'Is that country a party to the Apostille Convention?', def: 1, options: [opt(1, 'Yes'), opt(2, 'No')], showIf: (v) => v.a === 2 }],
    exemple: (v) => `Example for a passport copy certified in ${IN_NAME[country(v)]}${v.a === 2 ? ' for a Convention country such as Spain' : ''}`,
    run: (v) => {
      const c = country(v); const k: any = P.certify[c];
      if (v.a !== 2) return { head: ['Official fee to certify a copy', 'None set'], rows: [['Who can certify', k.who], ...(k.not ? [['Who cannot', k.not] as [string, string]] : []), ...(k.wording ? [['What they write on the copy', `“${k.wording}”`] as [string, string]] : []), ['Their fee', 'Not set by law: the person may charge, or not']], alert: k.caveat, sources: `${srcName(k.src)}, read on ${READ_ON}.` };
      const member = v.h !== 2;
      const r = apostilleCost(c, { docs: 1, prov: c === 'ca' ? pickJ(v) : undefined, notarized: true, authentication: !member, returnTo: 'none' });
      return { head: [`Official fee for the ${member ? 'apostille' : 'authentication'}`, fee0(r.total, c)],
        rows: [['Step 1: a notary public certifies the copy', 'Fee not regulated: ask before the appointment'], [`Step 2: ${r.office}`, `${fee0(r.fees, c)}${c === 'uk' ? ', plus courier or postage' : ''}`], ...(member ? [] : [['Step 3: the embassy of the destination country', 'Its own fee']] as Array<[string, string]>), ['When', r.time ?? 'No processing time published by the office']],
        alert: c === 'nz' ? k.abroad : 'An apostille confirms the notary’s signature, not the passport itself.', sources: `${srcName(r.src, k.srcAbroad)}, read on ${READ_ON}.` };
    },
  }),

  certify: () => ({
    title: 'Certify a copy: who can do it, and the official alternative', cta: 'A passport copy for another country',
    inputs: [COUNTRY('Country you are in'), ...PLACE((v) => v.doc === 2),
      { id: 'doc', label: 'Document to copy', def: 0, choisir: 'Choose the document to copy', options: [opt(1, 'Passport, driving licence or other identity document'), opt(2, 'Birth, marriage or death certificate'), opt(3, 'Diploma, bank statement or another paper')] }],
    exemple: (v) => `Example for a document copied in ${placeName(v)}`,
    run: (v) => {
      const c = country(v); const k: any = P.certify[c];
      const who: Array<[string, string]> = [['Who can certify a photocopy', k.who], ...(k.not ? [['Who cannot', k.not] as [string, string]] : []), ['Their fee', 'Not set by law: the person may charge, or not']];
      if (v.doc !== 2) return { head: ['Official fee to certify a copy', 'None set'], rows: who, alert: k.caveat ?? (k.inPersonOnly ? 'Copies are certified in person: the certifier must see the original.' : undefined), sources: `${srcName(k.src)}, read on ${READ_ON}.` };
      const j = pickJ(v); const r = certCost(j, 'birth');
      if (!r.known) return notRead(`${r.office}: a second official certificate`, r.link);
      return { head: [`A second official certificate from ${jurName(j)}`, moneyJ(r.total, j)], rows: [['Office', r.office], ['When', r.time || 'No time stated by the office'], ...who], alert: 'A certificate issued by the register office is already an official copy: ask the body which of the two it wants before paying for either.', sources: `${srcName(r.src, k.src)}, read on ${READ_ON}.` };
    },
  }),

  name: () => ({
    title: 'Change of name: the official fee where you register it', cta: 'Then update your driving licence',
    inputs: [COUNTRY('Country where you register the change'), ...PLACE(),
      { id: 'w', label: 'Who is changing name', def: 0, choisir: 'Choose who is changing name', options: [opt(1, 'An adult'), opt(2, 'A child, on their own application')] },
      NUM('k', 'Children added to the same application', EX.k, 'children', 10, { showIf: (v) => v.w === 1 }),
      { id: 't', label: 'Add a certificate where it is not included?', def: 2, options: [opt(1, 'No'), opt(2, 'Yes')], showIf: (v) => { const j = pickJSafe(v); return !!j && nameEntry(j)?.certIncluded === false; } }],
    exemple: (v) => `Example for one adult, ${Math.round(v.k) ? `${Math.round(v.k)} ${Math.round(v.k) === 1 ? 'child' : 'children'} added` : 'no child added'}, ${placeName(v)}`,
    run: (v) => {
      const j = pickJ(v); const child = v.w === 2;
      const r = nameCost(j, { who: child ? 'child' : 'adult', kids: child ? 0 : v.k, wantCert: v.t === 2 });
      if (!r.known) return notRead(`${r.office}: change of name`, r.link);
      const e: any = nameEntry(j);
      const rows: Array<[string, string]> = [[child ? 'Fee for the child' : 'Fee for the adult', moneyJ(r.fee, j)]];
      if (r.kids) rows.push([`${r.kids} ${r.kids === 1 ? 'child' : 'children'} added${r.familyRate ? '' : ' (no family rate published: full fee each)'}`, fee0(r.kidsFee, countryOf(j))]);
      rows.push(['Certificate', r.certIncluded ? 'Included in the fee' : r.certIncluded === false ? (r.certAdded ? `${moneyJ(r.certAdded, j)} added for one certificate` : `Not included: ${moneyJ(r.cert!, j)} if you want one`) : 'Not stated by the office']);
      rows.push(['Office', r.office], ['When', r.time]);
      if (j === 'ew') rows.push(['Deed poll you write yourself, not enrolled', 'No official fee']);
      if (j === 'ni') rows.push(['Deed poll application at the court, a separate route', moneyJ(e.courtDeedPoll, j)]);
      if (j === 'nsw' && child) rows.push(['Child aged 14 to 17', moneyJ(e.childOlder, j)]);
      if (j === 'nz' && child) rows.push(['Before the child’s second birthday', moneyJ(e.childUnder2, j)]);
      const alert = j === 'ew' ? 'The fee shown is for enrolling a deed poll at the court. Enrolment is optional: most bodies accept a deed poll that is not enrolled.'
        : r.agentFee ? 'Government fee only: the registry agent adds its own fee, which is not capped.' : undefined;
      return { head: [`Change of name, ${jurName(j)}`, moneyJ(r.total, j)], rows, alert, sources: `${srcName(r.src, e.srcChild, e.srcTime)}, read on ${READ_ON}.` };
    },
  }),

  deed: () => ({
    title: 'Deed poll: which route, what it costs', cta: 'Registry fees in Canada, Australia and New Zealand',
    inputs: [listField('q', 'Where you live', 'Choose where you live', ['England and Wales', 'Scotland', 'Northern Ireland', 'Ireland']),
      { id: 'w', label: 'Who is changing name', def: 1, options: [opt(1, 'An adult'), opt(2, 'A child under 18')], showIf: (v) => v.q === 4 },
      { id: 'e', label: 'Does the body you deal with ask for an enrolled deed poll?', def: 1, options: [opt(1, 'No, or I have not been asked'), opt(2, 'Yes, it wants it enrolled')], showIf: (v) => v.q === 1 }],
    exemple: (v) => (v.q === 1 ? 'Example for an adult in England who has not been asked for an enrolled deed poll' : v.q === 4 ? 'Example for an adult in Ireland' : 'Example for one adult'),
    run: (v) => {
      const N: any = P.name;
      if (v.q === 1) return v.e === 2
        ? { verdict: true, head: ['Enrolled deed poll, Royal Courts of Justice', money(N.ew.adult, 'uk')], rows: [['Forms', 'LOC020 (the deed poll), LOC021 (a statutory declaration) and LOC027 (list of documents)'], ['When', N.ew.time]], sources: `${srcName('deedEnrol')}, read on ${READ_ON}.` }
        : { verdict: true, head: ['Deed poll you make yourself, not enrolled', 'No official fee'], rows: [['Who can make one', 'Anyone aged 16 or over'], ['Witnesses', '2 witnesses aged 18 or over sign it'], ['If someone drafts it for you', 'A specialist agency or a solicitor may charge a fee']], sources: `${srcName('deedUnenrolled')}, read on ${READ_ON}.` };
      if (v.q === 2) return { verdict: true, head: ['Recording the change with National Records of Scotland', money(N.sc.adult, 'uk')], rows: [['Each additional family member', money(N.sc.extraPerson, 'uk')], ['Who can use it', 'People whose birth or adoption is registered in Scotland']], alert: 'Scotland records the change on your birth entry; no deed poll is enrolled at a court.', sources: `${srcName('nrsName')}, read on ${READ_ON}.` };
      if (v.q === 3) return { verdict: true, head: ['Recording the change with GRONI', money(N.ni.adult, 'uk')], rows: [['Each further family member applying at the same time', money(N.ni.extraPerson, 'uk')], ['Certificate showing the change', money(N.ni.cert, 'uk')], ['Deed poll application at the Court of Judicature, a separate route', money(N.ni.courtDeedPoll, 'uk')]], sources: `${srcName('groniName', 'niCourtFees')}, read on ${READ_ON}.` };
      const minor = v.w === 2;
      return { verdict: true, head: [`Deed poll at the Central Office of the High Court, ${minor ? 'child' : 'adult'}`, money(minor ? N.ie.child : N.ie.adult, 'ie')], rows: [['Stamp duty on the deed poll', money(N.ie.adult, 'ie')], ...(minor ? [['Supplemental affidavit', money(N.ie.childAffidavit, 'ie')] as [string, string]] : []), ['When', N.ie.time]], sources: `${srcName(minor ? 'ieDeedMinor' : 'ieDeedAdult')}, read on ${READ_ON}.` };
    },
  }),

  namecert: () => ({
    title: 'Name change certificate: price of a copy', cta: 'Not registered yet? The fee to change your name',
    inputs: [COUNTRY('Country where the change was registered'), ...PLACE()],
    exemple: (v) => `Example for one certificate, change registered in ${placeName(v)}`,
    run: (v) => {
      const j = pickJ(v); const r = nameCost(j, {}); const e: any = nameEntry(j);
      if (!r.known) return notRead(`${r.office}: change of name certificate`, r.link);
      const first: [string, string] = ['At registration', r.certIncluded ? 'One certificate is included in the registration fee' : r.certIncluded === false ? 'Not included: ordered and paid separately' : 'Not stated by the office'];
      const src = `${srcName(e.srcCert ?? r.src)}, read on ${READ_ON}.`;
      if (j === 'ew') return { head: ['England and Wales', 'No certificate'], vide: true, rows: [['Your proof', 'The deed poll itself: there is no register certificate'], ['Lost an enrolled deed poll', 'Copies of enrolled deeds are kept as court records; the price was not on the pages we read']], sources: src };
      if (j === 'ie') return { head: ['Ireland', 'No certificate'], vide: true, rows: [['Your proof', 'The deed poll enrolled at the Central Office of the High Court'], ['Enrolment', `${money(e.adult, 'ie')} stamp duty`]], sources: src };
      if (r.cert == null) return { head: [`${r.office}`, 'Not published'], vide: true, rows: [first], alert: 'The page we read gives no price for a further or replacement certificate.', go: goTo(r.link), sources: src };
      return { head: [`One change of name certificate, ${jurName(j)}`, moneyJ(r.cert, j)], rows: [first, ...(e.certUrgent ? [['By courier, printed the next business day', moneyJ(e.certUrgent, j)] as [string, string]] : []), ['Office', r.office]],
        alert: j === 'nz' ? 'New Zealand prints a new birth certificate showing the new name; people born abroad get a name change certificate instead.' : r.agentFee ? 'Government fee only: the registry agent adds its own fee.' : undefined, sources: src };
    },
  }),

  licence: () => ({
    title: 'New name on your driving licence: the fee', cta: 'Own a home? Your name on the land register',
    inputs: [listField('l', 'Where your licence was issued', 'Choose where your licence was issued', LIC_KEYS.map((k) => LIC_NAME[k]), [1, 4, 5]),
      YN('ph', 'Do you also want a new photo?', { showIf: (v) => v.l === 1 }), YN('lo', 'Have you lost the old licence?', { showIf: (v) => v.l === 1 })],
    exemple: () => 'Example for a licence you still hold, same photo',
    run: (v) => {
      const k = LIC_KEYS[Math.round(v.l) - 1]; const c = LIC_COUNTRY[k]; const r = licenceCost(k, { photo: v.ph === 2, lost: v.lo === 2 });
      if (!r.known) return notRead(r.office, r.link);
      if (!r.published) return notPublished(r.office, r.how, r.link);
      const L: any = (P.licence as any)[k];
      return { head: [`New name on the licence, ${LIC_NAME[k]}`, fee0(r.total, c)],
        rows: [...(k === 'gb' ? [['With a new photo', money(L.newPhoto, c)], ['If the old licence is lost', money(L.lost, c)]] as Array<[string, string]> : []), ...(r.how ? [['How', r.how] as [string, string]] : []), ['When', r.time || 'No time stated'], ['Office', r.office]],
        alert: k === 'nz' ? `Fee read on a page last updated on ${displayDate(L.pageDate, 'en-GB')}: confirm it with the agency.` : k === 'gb' ? 'You send the original document that proves the new name, for example a marriage certificate or deed poll.' : undefined,
        sources: `${sourceLink(L.src)?.label}, read on ${READ_ON}.` };
    },
  }),

  decl: () => ({
    title: 'Statutory declaration: the witness’s fee', cta: 'Which form to use',
    inputs: [listField('q', 'Where you make the declaration', 'Choose where you make it', DECL_KEYS.map((k) => DECL_NAME[k]), [1, 6, 4]),
      NUM('x', 'Exhibits attached', EX.x, 'exhibits', 100, { showIf: (v) => v.q === 1 || v.q === 4 }),
      NUM('pp', 'People making the same declaration', 1, 'people', 10, { showIf: (v) => v.q === 1 })],
    exemple: (v) => `Example for one person and ${Math.round(v.x) === 0 ? 'no exhibit' : `${Math.round(v.x)} exhibits`}, ${DECL_NAME[DECL_KEYS[Math.round(v.q) - 1]]}`,
    run: (v) => {
      const k = DECL_KEYS[Math.round(v.q) - 1]; const r = declarationFee(k, v.pp, v.x); const d: any = (P.declaration as any)[k]; const c = r.country;
      const who: [string, string] = ['Who can take it', r.who];
      if (!r.regulated) return { head: [`Fee in ${DECL_NAME[k]}`, 'Not set by law'], rows: [who, ['What to expect', k === 'au' ? 'The digital declaration through myGov needs no witness; a witness may or may not charge' : k === 'nz' ? 'A solicitor or notary may charge for the service' : 'The person may charge a fee: ask before you go']], sources: `${srcName(d.srcWho, d.srcAct)}, read on ${READ_ON}.` };
      if (k === 'ni') return { head: ['At the court office, Northern Ireland', money(r.total!, c)], rows: [who], alert: 'Fee charged by the court office. The fee of a private solicitor or commissioner was not on the pages we read.', sources: `${srcName(d.src, d.srcWho)}, read on ${READ_ON}.` };
      return { head: [`Regulated fee, ${DECL_NAME[k]}`, money(r.total!, c)], rows: [['Taking the declaration', money(r.declaration, c)], ['Exhibits marked', r.capped ? `${money(r.exhibits, c)} (ceiling reached)` : fee0(r.exhibits, c)], who],
        alert: k === 'ew' ? 'Fee set by an Order of 1993, shown on legislation.gov.uk in its original version only.' : 'Schedule published by the Supreme Court of Ireland, with no date of effect shown.', sources: `${srcName(d.src, d.srcWho)}, read on ${READ_ON}.` };
    },
  }),

  declform: () => ({
    title: 'Statutory declaration form: which one applies', cta: 'Can it be done online?',
    inputs: [COUNTRY('Country where the declaration is made'),
      { id: 'use', label: 'What the declaration is for', def: 2, options: [opt(1, 'Enrolling a deed poll at the court (England and Wales)'), opt(2, 'Anything else')], showIf: (v) => v.c === cNo('uk') },
      { id: 'b', label: 'Who asked for it', def: 1, options: [opt(1, 'A Commonwealth (federal) body'), opt(2, 'A state or territory body, or a state court')], showIf: (v) => v.c === cNo('au') }],
    exemple: (v) => `Example for a declaration made in ${IN_NAME[country(v)]}`,
    run: (v) => {
      const c = country(v);
      const out = (form: string, rows: Array<[string, string]>, key: string, alert?: string): MiniOut => ({ verdict: true, head: ['Form to use', form], rows, alert, go: goTo(sourceLink(key)), sources: `${srcName(key)}, read on ${READ_ON}.` });
      if (c === 'uk') return v.use === 1
        ? out('Form LOC021', [['What it is', 'The statutory declaration filed with the deed poll (form LOC020) and the list of documents (form LOC027)'], ['Who takes it', (P.declaration as any).ew.who]], 'deedEnrol')
        : out('No numbered form', [['Wording', 'The form of words in the Schedule to the Statutory Declarations Act 1835, typed on plain paper'], ['Who takes it', (P.declaration as any).ew.who], ['Check first', 'The body asking may supply its own template']], 'sda1835');
      if (c === 'ie') return out('No numbered form', [['Wording', 'The form in the Schedule to the Statutory Declarations Act 1938'], ['Who takes it', (P.declaration as any).ie.who]], 'sda1938');
      if (c === 'ca') return out('Set by the body asking', [['Who takes it', (P.declaration as any).ca.who], ['Check first', 'Forms differ by province and by purpose: use the one the requesting office supplies']], 'onCommissioner', 'We read no single Canada-wide form on an official page.');
      if (c === 'nz') return out('See the govt.nz page', [['Who takes it', (P.declaration as any).nz.who], ['How', 'Signed face to face: no e-signature and no video call']], 'nzStatdec');
      return v.b === 2
        ? out('The state’s own form', [['Victoria', 'Form and rules on the Victorian government page, in person or by audio visual link'], ['Other states and territories', 'Each has its own form: use the one from that state’s justice department']], 'vicStatdecs', 'We read the Victorian page only; the other states’ pages were not read.')
        : out('Commonwealth statutory declaration', [['Three ways to sign', 'On paper before a witness, by video link with a witness, or digitally through myGov with no witness'], ['Who can witness', (P.declaration as any).au.who]], 'auSdAct');
    },
  }),

  onlinedecl: () => ({
    title: 'Online stat dec: is it allowed where you are?', cta: 'Who can witness, and the fee',
    inputs: [listField('q', 'Which declaration', 'Choose the kind of declaration', ['Australia: Commonwealth declaration', 'Australia: Victorian declaration', 'Australia: another state or territory', 'New Zealand', 'United Kingdom', 'Ireland', 'Canada'], [1, 2, 4]),
      { id: 'm', label: 'How you want to sign', def: 0, choisir: 'Choose how you want to sign', options: [opt(1, 'Fully online, with no witness'), opt(2, 'By video call with a witness')] }],
    exemple: () => 'Example for a declaration signed fully online',
    run: (v) => {
      const video = v.m === 2; const A: any = P.declaration.au;
      const no = (why: string, key: string, alert?: string): MiniOut => ({ verdict: true, head: ['Allowed?', 'No'], rows: [['Why', why]], alert, sources: `${srcName(key)}, read on ${READ_ON}.` });
      const unknown = (why: string, key: string): MiniOut => ({ verdict: true, head: ['Allowed?', 'Not confirmed'], rows: [['What we read', why]], alert: 'Ask the body that requested the declaration before you sign remotely.', sources: `${srcName(key)}, read on ${READ_ON}.` });
      switch (Math.round(v.q)) {
        case 1: return video
          ? { verdict: true, head: ['Allowed?', 'Yes'], rows: [['How', 'A witness on the Commonwealth list watches you sign over a video link; electronic signatures are accepted'], ['Who can witness', A.who]], sources: `${srcName('auSdAct', 'auSdRegs')}, read on ${READ_ON}.` }
          : { verdict: true, head: ['Allowed?', 'Yes'], rows: [['How', 'Through myGov, the approved online platform, signed in with your digital identity'], ['Identity', `Verified with at least ${A.idDocs} identity documents`], ['Witness', 'None needed'], ['Fee', 'No fee is set by the Act or the Regulations']], sources: `${srcName('auSdAct', 'auSdRegs')}, read on ${READ_ON}.` };
        case 2: return video
          ? { verdict: true, head: ['Allowed?', 'Yes'], rows: [['How', 'The witness joins by audio visual link and the declaration can be signed electronically'], ['On the document', 'A statement that it was witnessed by audio visual link under the Oaths and Affirmations Act 2018']], alert: 'Copies of documents cannot be certified online in Victoria.', sources: `${srcName('vicStatdecs')}, read on ${READ_ON}.` }
          : no('A Victorian declaration always needs an authorised witness, in person or by audio visual link', 'vicStatdecs', 'With a witness on a video call it can still be done from home.');
        case 3: return unknown('We read the Commonwealth and Victorian rules only. A Commonwealth declaration can be signed online, but a state body may insist on its own form', 'auSdAct');
        case 4: return no('New Zealand declarations are signed face to face: no e-signatures and no video call', 'nzStatdec');
        case 5: return unknown('The 1835 Act speaks of a declaration made before a justice of the peace, notary or other officer; we found no government online service', 'sda1835');
        case 6: return unknown('The 1938 Act lists who may take a declaration; we found no government online service', 'sda1938');
        default: return unknown('Rules are set province by province; we read no official page on remote declarations', 'onCommissioner');
      }
    },
  }),

  sickleave: () => ({
    title: 'Stat dec for sick leave: is it enough?', cta: 'Make it online through myGov',
    inputs: [{ id: 'r', label: 'Has your employer asked for evidence?', def: 0, choisir: 'Say whether your employer asked for evidence', options: [opt(1, 'No'), opt(2, 'Yes')] },
      { id: 'a', label: 'What your award or enterprise agreement says about evidence', def: 0, choisir: 'Choose what your award or agreement says', options: [opt(1, 'Nothing, or I am not covered by one'), opt(2, 'It accepts a statutory declaration'), opt(3, 'It requires a medical certificate'), opt(4, 'I do not know')], showIf: (v) => v.r === 2 },
      NUM('d', 'Days of leave taken', 1, 'days', 30)],
    exemple: (v) => `Example for ${Math.round(v.d) === 1 ? 'one day' : `${Math.round(v.d)} days`} of paid personal leave in Australia`,
    run: (v) => {
      const d = Math.max(1, Math.round(v.d || 1)); const src = `${P.sickLeave.law}, compilation of ${displayDate(P.sickLeave.compilation, 'en-GB')}; Statutory Declarations Act 1959. Read on ${READ_ON}.`;
      const days: [string, string] = [`${d} ${d === 1 ? 'day' : 'days'} of leave`, 'The Act sets no minimum: evidence can be asked for a single day'];
      const cost: [string, string] = ['Cost of the declaration', 'No fee set by law; through myGov it needs no witness'];
      if (v.r !== 2) return { verdict: true, head: ['Evidence needed?', 'Not unless asked'], rows: [['The rule', 'You give evidence only if your employer requires it, after you have given notice of the leave'], days], sources: src };
      if (v.a === 3) return { verdict: true, head: ['Is a stat dec enough?', 'Probably not'], rows: [['Why', 'An award or enterprise agreement may set the kind of evidence; yours asks for a medical certificate'], days], alert: 'Read the exact clause: some require a certificate only after a set number of days.', sources: src };
      if (v.a === 2) return { verdict: true, head: ['Is a stat dec enough?', 'Yes'], rows: [['Why', 'Your award or enterprise agreement names it as accepted evidence'], days, cost], sources: src };
      return { verdict: true, head: ['Is a stat dec enough?', 'It can be'], rows: [['The test', 'Evidence that would satisfy a reasonable person that the leave was taken for a reason the Act allows, such as illness or injury'], days, cost], alert: v.a === 4 ? 'Check your award or enterprise agreement first: it may name the evidence required.' : 'The Act does not list accepted documents: the question is whether a reasonable person would be satisfied by yours.', sources: src };
    },
  }),

  divorce: () => ({
    title: 'Copy of a divorce order: where to ask, what it costs', cta: 'Sending it abroad? Apostille fees',
    inputs: [listField('q', 'Where the divorce was granted', 'Choose where the divorce was granted', DIV_KEYS.map((k) => DIV_NAME[k]), [1, 5, 8]),
      { id: 'kn', label: 'Do you know the case number and the court?', def: 1, options: [opt(1, 'Yes'), opt(2, 'No')], showIf: (v) => v.q === 1 },
      NUM('d', 'Period to search', EX.d, 'periods of 10 years', 10, { showIf: (v) => v.q === 1 && v.kn === 2 }),
      NUM('p', 'Pages of the judgment', EX.p, 'pages', 500, { showIf: (v) => v.q === 7 }),
      { id: 'b', label: 'How you ask', def: 1, options: [opt(1, 'In person at the registry'), opt(2, 'By mail')], showIf: (v) => v.q === 6 }],
    exemple: (v) => `Example for one copy, ${DIV_NAME[DIV_KEYS[Math.round(v.q) - 1]]}`,
    run: (v) => {
      const k = DIV_KEYS[Math.round(v.q) - 1]; const c = DIV_COUNTRY[k]; const D: any = (P.divorce as any)[k];
      const r = divorceCopy(k, { caseKnown: v.kn !== 2, decades: v.d, pages: v.p, byMail: v.b === 2 });
      if (!r.known) return notRead(r.office, r.link);
      if (!r.published) return notPublished(r.office, `The fee page lists ${money(D.application, c)} to apply for a dissolution and says all other Family Court applications have no fee; it gives no price for a copy of the order`, r.link);
      const rows: Array<[string, string]> = [['Where to ask', r.office]];
      if (r.time) rows.push(['When', r.time]);
      if (k === 'ew' && !r.search) rows.push(['Without the case number', `${money(D.searchPer10Years, c)} for each 10-year period searched`]);
      if (k === 'sc') rows.push(['Each further copy', money(D.extra, c)]);
      if (k === 'ni') rows.push(['Copy produced online', money(D.online, c)]);
      if (k === 'bc') rows.push(['Earliest date', `${D.waitDays} days after the divorce order`]);
      if (k === 'qc') rows.push(['Rate', `${money(D.perPage, c)} a page for the first 10 pages, then ${money(D.perPageAfter10, c)} a page`]);
      return { head: [r.search ? 'Search by the Central Family Court' : `Copy of the divorce order, ${DIV_NAME[k]}`, money(r.total, c)], rows, alert: r.caveat || undefined, sources: `${srcName(D.src, D.srcSearch, D.srcFee)}, read on ${READ_ON}.` };
    },
  }),

  land: () => ({
    title: 'New name on the land register: form and fee', cta: 'Your driving licence is next',
    inputs: [{ ...SUB('uk'), label: 'Where the property is', choisir: 'Choose where the property is', showIf: undefined, remember: undefined },
      { id: 'r', label: 'Why your name changed', def: 1, options: [opt(1, 'Marriage or civil partnership'), opt(2, 'Deed poll or another reason')], showIf: (v) => v.ju === jNo('ew') },
      YN('o', 'Do you want a copy of the updated title register?', { showIf: (v) => v.ju === jNo('ew') })],
    exemple: () => 'Example for a home in England, name changed by marriage, no copy of the register',
    run: (v) => {
      const k = JURS[Math.round(v.ju) - 1] as 'ew' | 'sc' | 'ni'; const r = landCost(k, v.o === 2);
      if (!r.known) return notRead(r.office, r.link);
      const L: any = P.land.ew;
      return { head: ['HM Land Registry, change of name', fee0(r.total, 'uk')], rows: [['Fee to change the name', 'No fee: write 0 under fees paid'], ...(r.copy ? [['Copy of the title register', money(r.copy, 'uk')] as [string, string]] : []), ['Form', L.form], ['What to send', `${L.evidence}, for example ${v.r === 2 ? 'the deed poll' : 'the marriage or civil partnership certificate'}`]],
        alert: v.r === 2 ? 'The guidance we read covers marriage and civil partnership. For a deed poll the form is the same, but HM Land Registry may ask for more evidence.' : 'Without a document that proves the change, HM Land Registry will not update the register.',
        sources: `${srcName('hmlrName')}, updated ${displayDate(L.pageDate, 'en-GB')}, read on ${READ_ON}.` };
    },
  }),
};

export const KINDS = () => Object.keys(SPECS);
export function getSpec(kind: string, _lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  return f();
}
