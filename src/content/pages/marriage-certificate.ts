import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'marriage-certificate', group: 'certs', order: 2, mini: 'marriage', next: 'change-of-name',
  related: ['change-of-name', 'replacement-birth-certificate', 'copy-of-divorce-certificate', 'apostille'],
  sources: ['groOrder', 'nrsOrder', 'spOrder', 'groni', 'ieCerts', 'onMarriage', 'qcFees', 'bcMarriage', 'abMarriage', 'mbFees', 'nsFees', 'peFees', 'nlFees', 'ntcaFees', 'nswFees', 'vicFees', 'nzMarriage'],
  en: {
    slug: 'marriage-certificate', nav: 'Marriage certificate copy', card: 'What a copy of your marriage certificate costs, and which format to ask for.',
    title: 'Marriage Certificate Copy 2026: Fee and Format by Office',
    description: 'Marriage certificate copy fees in 2026 for the UK, Ireland, Canada, Australia and New Zealand, with the format to ask for and the time each office states.',
    h1: 'Marriage certificate copy: fee, format and wait',
    intro: 'A marriage certificate copy is issued by the office of the place where you married: choose it to see the price and the format.',
    resume: (h) => {
      const { cert } = K(h);
      return `A copy of a marriage certificate comes from the register office of the place where the marriage was registered, whatever your nationality and wherever you live today. England and Wales charge ${h.mj(cert.ew.all.fee, 'ew')}, Northern Ireland ${h.mj(cert.ni.all.fee, 'ni')} and Ireland ${h.mj(cert.ie.all.fee, 'ie')}. In Canada a marriage certificate is often cheaper than a birth certificate: ${h.mj(cert.on.marriage.fee, 'on')} in Ontario, where the certified copy of the registration costs ${h.mj(cert.on.marriage.long, 'on')}, against ${h.mj(cert.bc.marriage.fee, 'bc')} in British Columbia and ${h.mj(cert.qc.all.fee, 'qc')} in Quebec. New South Wales charges ${h.mj(cert.nsw.all.fee, 'nsw')}, Victoria ${h.mj(cert.vic.all.fee, 'vic')} and New Zealand ${h.mj(cert.nz.marriage.fee, 'nz')}. Where an office sells two formats, check which one the passport office, bank or foreign authority accepts before you pay. A newly registered marriage can also take weeks to appear: Ontario warns of up to 8 weeks after registration before a certificate can be issued.`;
    },
    faqs: (h) => {
      const { cert } = K(h);
      return [
        { q: 'Which marriage certificate do I need to change my name?', a: `The official certificate issued by the registry. In Ontario that is the marriage certificate at ${h.mj(cert.on.marriage.fee, 'on')}; some bodies ask for the certified copy of the registration at ${h.mj(cert.on.marriage.long, 'on')}, which shows more detail. Ask the passport office or bank which one it accepts.` },
        { q: 'How soon after the wedding can I order the certificate?', a: 'Once the marriage is registered. The officiant sends the signed papers to the registry, and the entry has to be created before a certificate can be printed. Ontario states that an application may take up to 8 weeks after the marriage is registered to be processed.' },
        { q: 'I married abroad: where do I get a copy?', a: 'From the civil registry of the place where the marriage was celebrated. Each office on this page issues certificates only for the marriages it registered itself. To use a foreign certificate at home, expect to be asked for an apostille or a legalisation, and often a translation.' },
        { q: 'Do extra copies of a marriage certificate cost less?', a: `In Northern Ireland, yes: ${h.mj(cert.ni.all.extra, 'ni')} for each further copy ordered at the same time, against ${h.mj(cert.ni.all.fee, 'ni')} for the first. In England and Wales every copy costs the same ${h.mj(cert.ew.all.fee, 'ew')}. Scotland's National Records page shows ${h.mj(cert.sc.all.extra, 'sc')} for each further copy after the first.` },
      ];
    },
    body: (h) => {
      const { cert, certTable, readOn } = K(h);
      return `<h2>Marriage certificate copy: the fee by country</h2>
${certTable('marriage', ['uk', 'ie'], 'Marriage certificates, United Kingdom and Ireland')}
${certTable('marriage', ['ca'], 'Marriage certificates, Canadian provinces and territories')}
${certTable('marriage', ['au', 'nz'], 'Marriage certificates, Australian states and New Zealand')}
<p>Three Australian registries have a line without a figure for marriages: Queensland, Western Australia and South Australia. Their birth certificate pages were read, but the marriage certificate price was not on a page we could read on ${readOn}. It is probably the same fee as a birth certificate; we do not show a figure we have not read. The same goes for Tasmania, the Australian Capital Territory and the Northern Territory, and for Saskatchewan, New Brunswick, Yukon and Nunavut.</p>
<h2>Certificate or certified copy of the registration</h2>
<p>Several Canadian offices sell two documents. The certificate is a short document with the names, the date and the place. The certified copy of the registration reproduces the full entry, with the parents' names and the witnesses. In Ontario the first costs ${h.mj(cert.on.marriage.fee, 'on')} and the second ${h.mj(cert.on.marriage.long, 'on')}; in British Columbia ${h.mj(cert.bc.marriage.fee, 'bc')} and ${h.mj(cert.bc.marriage.long, 'bc')}, and the province notes that certified copies are not used for general identification. Nova Scotia sells a photographic print of the registration at ${h.mj(cert.ns.all.long, 'ns')}.</p>
<p>In the United Kingdom, Ireland, Australia and New Zealand there is a single official certificate. New Zealand also sells a printout of the entry at ${h.mj(cert.nz.marriage.printout, 'nz')}; ask whether a printout is accepted before choosing it over the certificate.</p>
<h2>How long it takes</h2>
<p>Standard times range from a few days to several weeks. The General Register Office sends the certificate 4 days after an order that includes the index reference. British Columbia prints a marriage certificate within 5 business days, then posts it from Victoria. Ontario takes 15 business days plus delivery, or 5 business days by courier with the premium service at ${h.mj(cert.on.marriage.urgent, 'on')}. New South Wales states up to 3 weeks for an online order. New Zealand states 8 working days.</p>
<h2>After you have the certificate</h2>
<p>A marriage certificate is the document many offices accept as proof of a new surname: the DVLA and HM Land Registry both change a name on it, with no fee. The ${h.a('change-of-name', 'change of name page')} shows where a registered change is needed instead. For a certificate that must be shown in another country, see ${h.a('apostille', 'apostille fees')}; for a marriage that has ended, the ${h.a('copy-of-divorce-certificate', 'copy of the divorce order')} comes from the court, not from the registry.</p>`;
    },
  },
});
