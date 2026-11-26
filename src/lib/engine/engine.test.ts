/** Each expected amount below is the figure quoted on the official page (reports/sources-*.md), not a copy of params. */
import { describe, it, expect } from 'vitest';
import { certCost, apostilleCost, nameCost, declarationFee, licenceCost, landCost, divorceCopy, ukBirthApostille, money, JURS, jursOf } from './index';
import { getSpec, KINDS } from '../mini-specs';

describe('certificates', () => {
  it('England and Wales: £12.50, priority £38.50, £3.50 without index reference, extra copies same price', () => {
    expect(certCost('ew', 'birth').total).toBe(12.5);
    expect(certCost('ew', 'birth', { urgent: true }).total).toBe(38.5);
    expect(certCost('ew', 'birth', { noIndex: true }).total).toBe(16);
    expect(certCost('ew', 'death', { copies: 3 }).total).toBe(37.5);
  });
  it('Scotland: NRS £15 then £10 a copy; no priority price published', () => {
    expect(certCost('sc', 'death', { copies: 2 }).total).toBe(25);
    expect(certCost('sc', 'birth', { urgent: true })).toMatchObject({ total: 15, urgentApplied: false });
  });
  it('Northern Ireland: £15, extra copy £8, priority £20', () => {
    expect(certCost('ni', 'death', { copies: 3 }).total).toBe(31);
    expect(certCost('ni', 'birth', { urgent: true }).total).toBe(20);
  });
  it('Ireland €20 a certificate', () => expect(certCost('ie', 'marriage', { copies: 2 }).total).toBe(40));
  it('Ontario: birth $25 / $55 / long $35 / $65; marriage and death $15 / $45 / $22 / $52', () => {
    expect(certCost('on', 'birth').total).toBe(25);
    expect(certCost('on', 'birth', { urgent: true }).total).toBe(55);
    expect(certCost('on', 'birth', { long: true }).total).toBe(35);
    expect(certCost('on', 'birth', { long: true, urgent: true }).total).toBe(65);
    expect(certCost('on', 'marriage').total).toBe(15);
    expect(certCost('on', 'death', { urgent: true }).total).toBe(45);
    expect(certCost('on', 'death', { long: true, urgent: true }).total).toBe(52);
  });
  it('Quebec $38.50 / $46.75 / $75; BC $27 / $60; Alberta $20; Manitoba $30; Nova Scotia $33 / $39.90', () => {
    expect(certCost('qc', 'birth').total).toBe(38.5);
    expect(certCost('qc', 'birth', { long: true }).total).toBe(46.75);
    expect(certCost('qc', 'death', { urgent: true }).total).toBe(75);
    expect(certCost('bc', 'marriage').total).toBe(27);
    expect(certCost('bc', 'birth', { urgent: true }).total).toBe(60);
    expect(certCost('ab', 'death').total).toBe(20);
    expect(certCost('mb', 'birth').total).toBe(30);
    expect(certCost('ns', 'birth', { long: true }).total).toBe(39.9);
  });
  it('PEI $25 birth, $35 marriage and death, rush +$50; NL $30 online; NWT $26 / $38', () => {
    expect(certCost('pe', 'birth').total).toBe(25);
    expect(certCost('pe', 'death', { urgent: true }).total).toBe(85);
    expect(certCost('nl', 'marriage').total).toBe(30);
    expect(certCost('nt', 'birth', { urgent: true }).total).toBe(38);
  });
  it('Australia: NSW $70 / $105, VIC $59.10, QLD $58.10 + $34.45, WA $60 + $44, SA $72 + $50', () => {
    expect(certCost('nsw', 'death', { urgent: true }).total).toBe(105);
    expect(certCost('vic', 'marriage').total).toBe(59.1);
    expect(certCost('qld', 'birth', { urgent: true }).total).toBeCloseTo(92.55, 2);
    expect(certCost('wa', 'death', { urgent: true }).total).toBe(104);
    expect(certCost('sa', 'birth', { urgent: true }).total).toBe(122);
    // Read on 2026-11-26 (relecture): Saskatchewan, and the marriage and death pages of QLD, WA, SA.
    expect(certCost('sk', 'birth').total).toBe(35);
    expect(certCost('sk', 'birth', { long: true }).total).toBe(40);
    expect(certCost('sk', 'death', { copies: 2 }).total).toBe(70);
    expect(certCost('qld', 'marriage', { urgent: true }).total).toBeCloseTo(92.55, 2);
    expect(certCost('qld', 'death').total).toBeCloseTo(58.1, 2);
    expect(certCost('wa', 'marriage', { urgent: true }).total).toBe(104);
    expect(certCost('sa', 'marriage', { urgent: true }).total).toBe(122);
  });
  it('New Zealand NZ$35', () => expect(certCost('nz', 'death', { copies: 2 }).total).toBe(70));
  it('offices we could not read give no figure, only a link', () => {
    for (const [j, t] of [['nb', 'birth'], ['yt', 'death'], ['nu', 'birth'], ['tas', 'birth'], ['act', 'marriage'], ['ntau', 'death']] as const) {
      const r = certCost(j, t);
      expect(r.known, `${j} ${t}`).toBe(false);
      expect(r.total).toBe(0);
      expect(r.link?.url, `${j} ${t}`).toMatch(/^https:\/\//);
    }
  });
});

describe('apostille', () => {
  it('FCDO: £45 paper, £35 e-Apostille, courier £6 / £32 / £42', () => {
    expect(apostilleCost('uk', { docs: 2, returnTo: 'uk' }).total).toBe(96);
    expect(apostilleCost('uk', { docs: 1, returnTo: 'europe' }).total).toBe(77);
    expect(apostilleCost('uk', { docs: 1, returnTo: 'world' }).total).toBe(87);
    expect(apostilleCost('uk', { docs: 3, service: 'e', returnTo: 'europe' }).total).toBe(105);
  });
  it('Ireland €40 a stamp, postage included', () => expect(apostilleCost('ie', { docs: 3 }).total).toBe(120));
  it('Canada: federal free; ON $16 / $32, BC $20, AB $25, SK $50, QC $66.50', () => {
    for (const p of ['mb', 'nb', 'nl', 'nt', 'ns', 'nu', 'pe', 'yt'] as const) expect(apostilleCost('ca', { docs: 4, prov: p })).toMatchObject({ total: 0, federal: true });
    expect(apostilleCost('ca', { docs: 1, prov: 'on' }).total).toBe(32);
    expect(apostilleCost('ca', { docs: 2, prov: 'on', notarized: true }).total).toBe(32);
    expect(apostilleCost('ca', { docs: 1, prov: 'bc' }).total).toBe(20);
    expect(apostilleCost('ca', { docs: 1, prov: 'ab' }).total).toBe(25);
    expect(apostilleCost('ca', { docs: 1, prov: 'sk' }).total).toBe(50);
    expect(apostilleCost('ca', { docs: 2, prov: 'qc' }).total).toBe(133);
  });
  it('DFAT A$105; NZ $37, authentication $74, urgent +$120 per 5 documents', () => {
    expect(apostilleCost('au', { docs: 2 }).total).toBe(210);
    expect(apostilleCost('au', { docs: 1, authentication: true }).total).toBe(105);
    expect(apostilleCost('nz', { docs: 1 }).total).toBe(37);
    expect(apostilleCost('nz', { docs: 1, authentication: true }).total).toBe(74);
    expect(apostilleCost('nz', { docs: 5, service: 'urgent' }).total).toBe(305);
    expect(apostilleCost('nz', { docs: 6, service: 'urgent' }).total).toBe(462);
  });
  it('British birth certificate with apostille sent to Europe: £12.50 + £45 + £32', () => {
    expect(ukBirthApostille('ew', { returnTo: 'europe' }).total).toBe(89.5);
    expect(ukBirthApostille('ni', { urgent: true, returnTo: 'uk' }).total).toBe(71);
    expect(ukBirthApostille('sc', { returnTo: 'world' }).total).toBe(102);
  });
});

describe('change of name', () => {
  it('UK and Ireland', () => {
    expect(nameCost('ew').total).toBe(53.05);
    expect(nameCost('ew', { unenrolled: true }).total).toBe(0);
    expect(nameCost('sc', { kids: 2 }).total).toBe(60);
    expect(nameCost('ni', { kids: 1, wantCert: true }).total).toBe(66);
    expect(nameCost('ie').total).toBe(60);
    expect(nameCost('ie', { who: 'child' }).total).toBe(80);
  });
  it('Canada', () => {
    expect(nameCost('on', { kids: 2 }).total).toBe(181);
    expect(nameCost('bc', { kids: 1 }).total).toBe(164);
    expect(nameCost('bc', { who: 'child' }).total).toBe(137);
    expect(nameCost('ab').total).toBe(120);
    expect(nameCost('qc', { kids: 1 }).total).toBe(197.75);
    expect(nameCost('mb', { kids: 1 }).total).toBeCloseTo(190.14, 2);
    expect(nameCost('ns').total).toBe(165.7);
    expect(nameCost('nl').total).toBe(135);
    expect(nameCost('pe', { kids: 1 }).total).toBe(200);
    expect(nameCost('nt', { kids: 1 }).total).toBe(223);
  });
  it('Australia and New Zealand: certificate included or not', () => {
    expect(nameCost('nsw').total).toBe(203);
    expect(nameCost('nsw', { wantCert: true }).total).toBe(273);
    expect(nameCost('nsw', { who: 'child' }).total).toBe(161);
    expect(nameCost('vic', { wantCert: true }).total).toBe(148.6);
    expect(nameCost('qld').total).toBe(220);
    expect(nameCost('wa', { kids: 2, wantCert: true }).total).toBe(266);
    expect(nameCost('sa').total).toBe(322);
    expect(nameCost('nz', { wantCert: true }).total).toBe(215);
  });
  it('unread offices: no figure', () => { for (const j of ['sk', 'nb', 'yt', 'nu', 'tas', 'act', 'ntau'] as const) expect(nameCost(j)).toMatchObject({ known: false, total: 0 }); });
});

describe('declarations, licences, land register, divorce copies', () => {
  it('commissioner for oaths: England and Wales £5 a person + £2 an exhibit; Ireland €10 + €2 capped at €30', () => {
    expect(declarationFee('ew', 1, 0).total).toBe(5);
    expect(declarationFee('ew', 2, 3).total).toBe(16);
    expect(declarationFee('ie', 1, 4).total).toBe(18);
    expect(declarationFee('ie', 1, 20)).toMatchObject({ total: 40, capped: true });
    expect(declarationFee('ni').total).toBe(49);
    for (const k of ['sc', 'ca', 'au', 'nz'] as const) expect(declarationFee(k)).toMatchObject({ regulated: false, total: null });
  });
  it('driving licence: DVLA free, £17 new photo, £20 lost; DVA free; NZ $26.30; NSW and QLD no amount; NDLS not read', () => {
    expect(licenceCost('gb').total).toBe(0);
    expect(licenceCost('gb', { photo: true }).total).toBe(17);
    expect(licenceCost('gb', { photo: true, lost: true }).total).toBe(20);
    expect(licenceCost('ni')).toMatchObject({ total: 0, published: true });
    expect(licenceCost('nz').total).toBe(26.3);
    expect(licenceCost('nsw')).toMatchObject({ known: true, published: false });
    expect(licenceCost('ie').known).toBe(false);
  });
  it('HM Land Registry: no fee, £7 for a copy of the title register', () => {
    expect(landCost('ew').total).toBe(0);
    expect(landCost('ew', true).total).toBe(7);
    expect(landCost('sc').known).toBe(false);
  });
  it('divorce copies', () => {
    expect(divorceCopy('ew').total).toBe(14);
    expect(divorceCopy('ew', { caseKnown: false, decades: 2 })).toMatchObject({ total: 178, search: true });
    expect(divorceCopy('sc').total).toBe(15);
    expect(divorceCopy('ni').total).toBe(17);
    expect(divorceCopy('ie').total).toBe(15);
    expect(divorceCopy('on').total).toBe(25);
    expect(divorceCopy('bc').total).toBe(40);
    expect(divorceCopy('bc', { byMail: true }).total).toBe(50);
    expect(divorceCopy('qc', { pages: 5 }).total).toBeCloseTo(19.25, 2);
    expect(divorceCopy('qc', { pages: 12 }).total).toBeCloseTo(39.7, 2);
    expect(divorceCopy('au').known).toBe(false);
    expect(divorceCopy('nz')).toMatchObject({ known: true, published: false });
  });
  it('currencies stay apart', () => {
    expect(money(12.5, 'uk')).toBe('£12.50');
    expect(money(20, 'ie')).toBe('€20');
    expect(money(25, 'ca')).toBe('CA$25');
    expect(money(70, 'au')).toBe('A$70');
    expect(money(35, 'nz')).toBe('NZ$35');
  });
});

describe('tools: every combination of choices answers without error and never shows NaN or undefined', () => {
  for (const kind of KINDS()) it(kind, () => {
    const spec = getSpec(kind, 'en');
    const choix = spec.inputs.map((i) => (i.options ? i.options.map((o) => Number(o.value)) : [i.def, 0, 3, 12]));
    let n = 0;
    const rec = (k: number, v: Record<string, number>) => {
      if (k === spec.inputs.length) {
        // Same rule as the component: no answer while a visible required choice is empty.
        if (spec.inputs.some((i) => i.choisir && !v[i.id] && (!i.showIf || i.showIf(v)))) return;
        const out = spec.run(v, {}); n++;
        const txt = JSON.stringify(out) + (typeof spec.exemple === 'function' ? spec.exemple(v) : spec.exemple ?? '');
        expect(txt, `${kind} ${JSON.stringify(v)}`).not.toMatch(/NaN|undefined|null,"/);
        expect(out.head[1].length, `${kind} ${JSON.stringify(v)}`).toBeGreaterThan(0);
        return;
      }
      const i = spec.inputs[k];
      for (const x of choix[k]) rec(k + 1, { ...v, [i.id]: x });
    };
    rec(0, {});
    expect(n).toBeGreaterThan(0);
  });
  it('every province, state and nation is offered', () => { expect(JURS.length).toBe(26); expect(jursOf('ca').length).toBe(13); expect(jursOf('au').length).toBe(8); });
});
