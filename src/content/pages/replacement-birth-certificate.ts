import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'replacement-birth-certificate', group: 'certs', order: 1, mini: 'birth', next: 'apostille',
  related: ['apostille-british-birth-certificate', 'marriage-certificate', 'death-certificate', 'certify-documents'],
  sources: ['groOrder', 'nrsOrder', 'spOrder', 'groni', 'ieCerts', 'onBirth', 'qcFees', 'bcBirth', 'abBirth', 'mbFees', 'nsFees', 'peFees', 'nlFees', 'ntcaFees', 'nswFees', 'vicFees', 'qldBirth', 'waBirth', 'saBirth', 'nzBirth', 'nzTimes'],
  en: {
    slug: 'replacement-birth-certificate', nav: 'Replacement birth certificate', card: 'Fee and waiting time for a new birth certificate, by place of birth.',
    title: 'Replacement Birth Certificate 2026: Official Fee and Wait',
    description: 'Replacement birth certificate fees in 2026 by place of birth: England, Scotland, Ireland, every Canadian province read, Australian states and New Zealand.',
    h1: 'Replacement birth certificate: the official fee and the wait',
    intro: 'A replacement birth certificate comes from the register office of the place where you were born: choose it to see the fee and the time.',
    resume: (h) => {
      const { cert, M } = K(h);
      return `A replacement birth certificate is ordered from the register office of the place of birth, never from the place where you live now. In England and Wales the General Register Office charges ${h.mj(cert.ew.all.fee, 'ew')}, or ${h.mj(cert.ew.all.urgent, 'ew')} for its priority service, and adds ${h.mj(cert.ew.all.noIndexAdd, 'ew')} when you cannot give the index reference. Northern Ireland charges ${h.mj(cert.ni.all.fee, 'ni')} and Ireland ${h.mj(cert.ie.all.fee, 'ie')}. Scotland shows two prices on two official pages, ${h.mj(cert.sc.all.fee, 'sc')} and ${h.mj(cert.sc.alt.fee, 'sc')}. In Canada the fee runs from ${h.mj(cert.ab.birth.fee, 'ab')} in Alberta, before the registry agent's own fee, to ${h.mj(cert.qc.all.fee, 'qc')} in Quebec; Ontario charges ${h.mj(cert.on.birth.fee, 'on')}. Australian states charge between ${h.mj(cert.qld.birth.fee, 'qld')} in Queensland and ${h.mj(cert.sa.birth.fee, 'sa')} in South Australia, and New Zealand ${h.mj(cert.nz.birth.fee, 'nz')}. A fast service exists in most places and can cost up to three times the standard price: ${h.mj(M.certCost('nsw', 'birth', { urgent: true }).total, 'nsw')} in New South Wales, for example.`;
    },
    faqs: (h) => {
      const { cert } = K(h);
      return [
        { q: 'Can I order a replacement birth certificate from the country I live in now?', a: `Only the office that holds the birth entry can issue it. Someone born in Ontario who lives in London orders from ServiceOntario, at ${h.mj(cert.on.birth.fee, 'on')}; someone born in England who lives in Sydney orders from the General Register Office, at ${h.mj(cert.ew.all.fee, 'ew')}. Most offices take online orders from abroad and post the certificate.` },
        { q: 'What is the GRO index reference and what if I do not have it?', a: `It is the reference of the birth entry in the General Register Office index for England and Wales. Without it the office searches for the entry and charges ${h.mj(cert.ew.all.noIndexAdd, 'ew')} more for each search, and the certificate takes 15 working days instead of being sent 4 days after you apply.` },
        { q: 'Is a short birth certificate enough, or do I need the long form?', a: `Where two formats are sold, the long form or certified copy of the registration reproduces the full entry and is often the one asked for a passport or for use abroad. It costs ${h.mj(cert.on.birth.long, 'on')} in Ontario against ${h.mj(cert.on.birth.fee, 'on')} for the short certificate, and ${h.mj(cert.qc.all.long, 'qc')} against ${h.mj(cert.qc.all.fee, 'qc')} in Quebec. Ask the body that wants the certificate which one it accepts before you pay.` },
        { q: 'How fast can I get a birth certificate in an emergency?', a: `The General Register Office sends a priority certificate the next working day if you order by 4pm, for ${h.mj(cert.ew.all.urgent, 'ew')}. Northern Ireland issues a priority certificate the same working day when the request arrives before noon, for ${h.mj(cert.ni.all.urgent, 'ni')}. British Columbia prints the next business day and sends by courier for ${h.mj(cert.bc.birth.urgent, 'bc')}.` },
      ];
    },
    body: (h) => {
      const { cert, certTable, readOn, M } = K(h);
      return `<h2>Replacement birth certificate fees in the United Kingdom and Ireland</h2>
${certTable('birth', ['uk', 'ie'], 'Birth certificates, United Kingdom and Ireland')}
<p>England and Wales have one office for everyone, the General Register Office, and one price whatever the age of the entry. The ${h.src('groOrder', 'GOV.UK order page')} says a certificate ordered with its index reference is sent 4 days after you apply, and that extra copies cost the same as the first. Northern Ireland is the only UK nation with a cheaper price for extra copies ordered at the same time: ${h.mj(cert.ni.all.extra, 'ni')} each.</p>
<p>Scotland needs a word of caution. On ${readOn}, the ${h.src('nrsOrder', 'National Records of Scotland order page')}, updated on ${h.date(h.P.sources.nrsOrder.published)}, showed ${h.mj(cert.sc.all.fee, 'sc')} for the first copy and ${h.mj(cert.sc.all.extra, 'sc')} for each further copy, while the ${h.src('spOrder', 'ScotlandsPeople order page')}, which is the service the order goes through, showed ${h.mj(cert.sc.alt.fee, 'sc')}. We show the dated page in the tool and both prices here; the basket will show the one that applies on the day. Postage is added in both cases.</p>
<p>Ireland charges ${h.mj(cert.ie.all.fee, 'ie')} for a certificate that can be used for official purposes. A plain copy of the entry, for family research only, costs ${h.mj(cert.ie.all.uncertified, 'ie')}, and a General Register Office authentication stamp, sometimes asked before an apostille, adds ${h.mj(cert.ie.all.authentication, 'ie')}.</p>
<h2>Canada: each province sets its own fee</h2>
${certTable('birth', ['ca'], 'Birth certificates, Canadian provinces and territories')}
<p>Three things change the Canadian price. The format: Ontario, Quebec, British Columbia, Nova Scotia, Prince Edward Island and the Northwest Territories sell a long form or certified copy at a higher price. The channel: Newfoundland and Labrador charges ${h.mj(cert.nl.all.fee, 'nl')} online and ${h.mj(cert.nl.all.feeOffline, 'nl')} otherwise. The agent: Alberta issues certificates only through registry agents, who add their own fee to the ${h.mj(cert.ab.birth.fee, 'ab')} government fee. Quebec's schedule is in effect until ${h.date(cert.qc.all.until)}; a new one usually follows on 1 April.</p>
<p>Four offices appear without a figure: Saskatchewan, New Brunswick, Yukon and Nunavut. Their pages refused automated reading on ${readOn}, and we do not copy a fee from another website. The link in the table goes to each office.</p>
<h2>Australia and New Zealand</h2>
${certTable('birth', ['au', 'nz'], 'Birth certificates, Australian states and New Zealand')}
<p>Australian registries raise their fees on 1 July each year; the New South Wales and Victorian figures are those in force since ${h.date(cert.nsw.all.since)}. New South Wales sells a priority service at ${h.mj(M.certCost('nsw', 'birth', { urgent: true }).total, 'nsw')}; Queensland, Western Australia and South Australia add a surcharge to the standard fee instead. Victoria lists no faster service on its fee page. New Zealand posts a standard certificate free of charge and asks ${h.mj(cert.nz.birth.courier, 'nz')} for a courier.</p>
<h2>Before you order</h2>
<ol><li><strong>Order from the official office.</strong> Commercial agencies resell the same certificate and add their own charge to the fee shown here.</li><li><strong>Check the format wanted.</strong> A passport office or a foreign authority often wants the long form.</li><li><strong>Count the post.</strong> Most times in the tables are processing times; delivery comes on top.</li><li><strong>Going abroad?</strong> Order the certificate first, then ${h.a('apostille', 'add the apostille')}; in the United Kingdom the ${h.a('apostille-british-birth-certificate', 'two fees are added up here')}.</li></ol>`;
    },
  },
});
