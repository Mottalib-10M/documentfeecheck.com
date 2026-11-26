/** Shortcuts shared by the page files: the fee data, the engine and the tables built from them. No amount is typed here. */
import type { Helpers } from '../lib/guide-types';
import type { Country, Jur, CertType } from '../lib/engine/index';

const CAP = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const K = (h: Helpers) => {
  const P = h.P as any; const M = h.M;
  const cert = P.cert, ap = P.apostille, nm = P.name, decl = P.declaration, lic = P.licence, div = P.divorce, land = P.land, cy = P.certify;
  /** Link to an office page we could not read: the reader gets the address, never a second-hand figure. */
  const unread = (key: string) => { const u = P.unread[key]; return u ? `not verified: see <a href="${u.url}" target="_blank" rel="nofollow noopener noreferrer">${u.label}</a>` : 'not verified'; };
  const readOn = h.date(P.retrieved_at);
  const jurs = (cs: Country[]) => cs.flatMap((c) => M.jursOf(c));

  /** One row per nation, province or state for a kind of certificate. */
  const certRows = (t: CertType, cs: Country[]) => jurs(cs).map((j: Jur) => {
    const std = M.certCost(j, t);
    if (!std.known) return [M.jurName(j), unread(cert[j].unread), '–', '–'];
    const fast = M.certCost(j, t, { urgent: true });
    return [M.jurName(j), h.mj(std.total, j), fast.urgentApplied ? h.mj(fast.total, j) : 'none published', CAP(std.time || 'not stated')];
  });
  const certTable = (t: CertType, cs: Country[], caption: string) => h.table(['Where it was registered', 'One certificate', 'Fast service', 'Standard time'], certRows(t, cs), `${caption}. Official fees read on ${readOn}`, ['l', 'r', 'r', 'l']);

  /** Change of name: registration fee, family rate, certificate. */
  const nameRows = (cs: Country[]) => jurs(cs).map((j: Jur) => {
    const r = M.nameCost(j, {}); const e = M.nameEntry(j);
    if (!r.known) return [M.jurName(j), unread(nm[j].unread), '–', '–'];
    const rate = e.childWith ?? e.extraPerson;
    return [M.jurName(j), h.mj(r.fee, j), rate == null ? 'no family rate published' : rate === 0 ? 'no fee' : h.mj(rate, j), r.certIncluded ? 'included' : r.certIncluded === false ? `${h.mj(r.cert!, j)} more` : 'not stated'];
  });
  const nameTable = (cs: Country[], caption: string) => h.table(['Where you register', 'One adult', 'Each child or relative added', 'Certificate'], nameRows(cs), `${caption}. Official fees read on ${readOn}`, ['l', 'r', 'r', 'l']);

  /** Apostille: every issuing authority of the five countries. */
  const apRows = () => {
    const rows: string[][] = [
      ['United Kingdom: FCDO, paper', h.m(ap.uk.paper, 'uk'), CAP(ap.uk.time)],
      ['United Kingdom: FCDO, e-Apostille', h.m(ap.uk.e, 'uk'), CAP(ap.uk.eTime)],
      ['Ireland: Department of Foreign Affairs', h.m(ap.ie.fee, 'ie'), CAP(ap.ie.time)],
      ['Canada: Global Affairs Canada', 'no fee', CAP(ap.ca.time)],
    ];
    for (const [k, p] of Object.entries(ap.ca.provinces) as Array<[Jur, any]>) rows.push([`Canada: ${M.jurName(k)}`, p.notarized !== p.official ? `${h.m(p.notarized, 'ca')} notarized, ${h.m(p.official, 'ca')} official` : h.m(p.official, 'ca'), CAP(p.time)]);
    rows.push(['Australia: DFAT', h.m(ap.au.fee, 'au'), 'No time published'], ['New Zealand: Internal Affairs', h.m(ap.nz.fee, 'nz'), CAP(ap.nz.time)]);
    return rows;
  };
  const apTable = (caption: string) => h.table(['Authority', 'Per document', 'Time'], apRows(), `${caption}. Official fees read on ${readOn}`, ['l', 'r', 'l']);

  return { P, M, cert, ap, nm, decl, lic, div, land, cy, unread, readOn, certTable, nameTable, apTable, CAP };
};
