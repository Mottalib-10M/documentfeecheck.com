import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'death-certificate', group: 'certs', order: 3, mini: 'death', next: 'apostille',
  related: ['replacement-birth-certificate', 'marriage-certificate', 'certify-documents', 'apostille'],
  sources: ['groOrder', 'nrsOrder', 'spOrder', 'groni', 'ieCerts', 'onDeath', 'qcFees', 'bcDeath', 'abDeath', 'mbFees', 'nsFees', 'peFees', 'nlFees', 'ntcaFees', 'nswFees', 'vicFees', 'waDeath', 'saDeath', 'nzDeath'],
  en: {
    slug: 'death-certificate', nav: 'Death certificate copies', card: 'Total for the certified copies of a death certificate you need.',
    title: 'Death Certificate 2026: Cost of Certified Copies by Office',
    description: 'Death certificate fees in 2026: price of the first certified copy and of each extra copy in the UK, Ireland, Canada, Australia and New Zealand, with times.',
    h1: 'Death certificate: what the certified copies cost',
    intro: 'A death certificate is needed in several certified copies: enter how many, and see the total at the office that registered the death.',
    resume: (h) => {
      const { cert, M } = K(h);
      return `After a death, each bank, insurer, pension fund and land registry may ask for its own certified copy of the death certificate, so the useful figure is the total for several copies, not the price of one. In England and Wales every copy costs ${h.mj(cert.ew.all.fee, 'ew')}: five copies come to ${h.mj(M.certCost('ew', 'death', { copies: 5 }).total, 'ew')}. Northern Ireland charges ${h.mj(cert.ni.all.fee, 'ni')} for the first copy and ${h.mj(cert.ni.all.extra, 'ni')} for each further copy ordered at the same time, so five copies cost ${h.mj(M.certCost('ni', 'death', { copies: 5 }).total, 'ni')}. Ireland charges ${h.mj(cert.ie.all.fee, 'ie')} a certificate. In Canada, Ontario charges ${h.mj(cert.on.death.fee, 'on')}, British Columbia ${h.mj(cert.bc.death.fee, 'bc')} and Quebec ${h.mj(cert.qc.all.fee, 'qc')}; Newfoundland and Labrador charges nothing during the first year after the death. In Australia a copy costs ${h.mj(cert.nsw.all.fee, 'nsw')} in New South Wales and ${h.mj(cert.vic.all.fee, 'vic')} in Victoria, and in New Zealand ${h.mj(cert.nz.death.fee, 'nz')}. Copies bought later cost the full first-copy price again, so ordering enough at once is the cheapest route.`;
    },
    faqs: (h) => {
      const { cert } = K(h);
      return [
        { q: 'How many copies of a death certificate should I order?', a: `One for each organisation that will not accept a photocopy and will not return the original quickly: typically each bank, each insurer, each pension provider and the land registry. Where extra copies are cheaper when ordered together, as in Northern Ireland at ${h.mj(cert.ni.all.extra, 'ni')} against ${h.mj(cert.ni.all.fee, 'ni')}, ordering too few costs more later.` },
        { q: 'Who can order a death certificate?', a: 'The rules differ from one office to the next. Some issue a certificate to anyone who can identify the entry; others issue only to the next of kin, the executor or a person with a legal interest, and ask for proof. The order form of each office states who may apply, and it is worth reading before you pay, because a refused order is not always refunded.' },
        { q: 'Is there a faster service for death certificates?', a: `In most places, at a price. England and Wales send a priority certificate the next working day for ${h.mj(cert.ew.all.urgent, 'ew')}; Northern Ireland issues one the same working day for ${h.mj(cert.ni.all.urgent, 'ni')} when the request arrives before noon; Ontario delivers in 5 business days by courier for ${h.mj(cert.on.death.urgent, 'on')}. Victoria lists no faster service.` },
        { q: 'Does a death certificate show the cause of death?', a: `It depends on the office and on the format. Prince Edward Island sells both: ${h.mj(cert.pe.death.fee, 'pe')} without the cause of death and ${h.mj(cert.pe.death.withCause, 'pe')} with it. Ask each organisation which version it needs before you order, because the two are not interchangeable everywhere.` },
      ];
    },
    body: (h) => {
      const { cert, certTable, readOn, M } = K(h);
      const five = (j: any) => h.mj(M.certCost(j, 'death', { copies: 5 }).total, j);
      return `<h2>Death certificate cost: one copy, and five</h2>
${h.table(['Office', 'First copy', 'Each further copy', 'Five copies'], (['ew', 'sc', 'ni', 'ie', 'on', 'qc', 'bc', 'nsw', 'vic', 'nz'] as const).map((j) => { const r = M.certCost(j, 'death', { copies: 2 }); return [M.jurName(j), h.mj(r.first, j), h.mj(r.extraEach, j), five(j)]; }), `Certified copies ordered together, standard service. Official fees read on ${readOn}`, ['l', 'r', 'r', 'r'])}
<p>Only two offices in the table price further copies below the first: Northern Ireland and Scotland, where the National Records page shows ${h.mj(cert.sc.all.extra, 'sc')} for each additional copy after a first copy at ${h.mj(cert.sc.all.fee, 'sc')} (the ScotlandsPeople page shows ${h.mj(cert.sc.alt.fee, 'sc')} for the first copy). Everywhere else each copy costs the same, so the saving from ordering together is only the postage and the wait.</p>
<h2>Every office, standard and fast service</h2>
${certTable('death', ['uk', 'ie'], 'Death certificates, United Kingdom and Ireland')}
${certTable('death', ['ca'], 'Death certificates, Canadian provinces and territories')}
${certTable('death', ['au', 'nz'], 'Death certificates, Australian states and New Zealand')}
<p>Alberta's ${h.mj(cert.ab.death.fee, 'ab')} is the government fee; the registry agent who takes the order adds its own. Newfoundland and Labrador issues a death certificate without a fee within the first year after the death, then charges ${h.mj(cert.nl.all.feeOffline, 'nl')}, or ${h.mj(cert.nl.all.fee, 'nl')} online. Queensland is shown without a figure because its death certificate page could not be read on ${readOn}.</p>
<h2>When the certificates arrive</h2>
<p>A death must be registered before any certificate exists. Once it is, British Columbia prints within 2 to 5 business days and Ontario within 15 business days, or 5 with its premium service at ${h.mj(cert.on.death.urgent, 'on')}. South Australia processes a priority order within 1 business day for ${h.mj(cert.sa.death.urgentAdd, 'sa')} more.</p>
<h2>Copies for another country</h2>
<p>A death certificate used abroad, for a foreign bank account or property, usually needs an ${h.a('apostille', 'apostille')} on each copy sent. A photocopy signed by a solicitor is a different thing: the ${h.a('certify-documents', 'certified copies page')} explains who can sign one and when a new official certificate is the safer choice.</p>`;
    },
  },
});
