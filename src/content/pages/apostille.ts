import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'apostille', group: 'abroad', order: 1, mini: 'apostille', next: 'legalise-documents',
  related: ['legalise-documents', 'apostille-british-birth-certificate', 'certified-copy-of-passport', 'replacement-birth-certificate'],
  sources: ['fcdo', 'dfaIe', 'gacReq', 'gacTime', 'onApostille', 'bcApostille', 'abApostille', 'skApostille', 'qcApostille', 'dfatForm', 'nzApostilleForm', 'nzOverseas', 'hcch'],
  en: {
    slug: 'apostille', nav: 'Apostille fees', card: 'Official apostille fee and waiting time for your documents, by country.',
    title: 'Apostille 2026: Official Fees and Times in Five Countries',
    description: 'Apostille fees in 2026: FCDO paper and e-Apostille, Ireland, Global Affairs Canada and the five provinces, DFAT in Australia and New Zealand, with times.',
    h1: 'Apostille: the official fee and how long it takes',
    intro: 'An apostille is issued by the state that issued the document: choose the country and the number of documents to see the fee.',
    resume: (h) => {
      const { ap, M } = K(h);
      return `An apostille is a certificate that a state attaches to one of its own public documents so that it is accepted in the other countries of the Apostille Convention, ${h.P.hague.parties} of them on the day we checked. It is always issued by the country the document comes from. In the United Kingdom the Foreign, Commonwealth and Development Office (FCDO) Legalisation Office charges ${h.m(ap.uk.paper, 'uk')} for a paper apostille, plus the return courier, and ${h.m(ap.uk.e, 'uk')} for an e-Apostille. Ireland's Department of Foreign Affairs charges ${h.m(ap.ie.fee, 'ie')} a stamp, return postage included. In Canada, Global Affairs Canada charges nothing, but documents from five provinces go to the province instead: ${h.m(ap.ca.provinces.bc.official, 'ca')} in British Columbia, ${h.m(ap.ca.provinces.ab.official, 'ca')} in Alberta, ${h.m(ap.ca.provinces.on.official, 'ca')} for an Ontario government document, ${h.m(ap.ca.provinces.sk.official, 'ca')} in Saskatchewan and ${h.m(ap.ca.provinces.qc.official, 'ca')} in Quebec. Australia's Department of Foreign Affairs and Trade (DFAT) charges ${h.m(ap.au.fee, 'au')} a document since ${h.date(ap.au.since)}, and New Zealand ${h.m(ap.nz.fee, 'nz')}. The fee is per document: three certificates in the United Kingdom cost ${h.m(M.apostilleCost('uk', { docs: 3, returnTo: 'uk' }).total, 'uk')} with one UK courier return.`;
    },
    faqs: (h) => {
      const { ap } = K(h);
      return [
        { q: 'How long does an apostille take?', a: `The FCDO states usually up to 25 working days for a paper apostille, plus the courier, and up to 2 working days for an e-Apostille. Ireland states 3 to 7 working days by post and 30 minutes at its counter. Global Affairs Canada was processing requests received 25 business days earlier when we read its page. New Zealand states 15 working days, or 5 with its urgent service at ${h.m(ap.nz.urgentAdd, 'nz')} more. DFAT publishes no figure.` },
        { q: 'Can I get an e-Apostille for a birth or marriage certificate?', a: 'Not in the United Kingdom. The FCDO lists birth, death, marriage, civil partnership and adoption certificates, and any other General Register Office document, among those that cannot get an e-Apostille. They need the paper service. New Zealand issues an e-apostille at the same price as the paper one.' },
        { q: 'Is the apostille fee charged per document or per order?', a: `Per document, in every country on this page. Ontario states that fees apply to each document authenticated; Ireland charges ${h.m(ap.ie.fee, 'ie')} for each stamp. Only the extras are per order: the FCDO courier is priced per 1.5 kg parcel, and New Zealand's urgent fee of ${h.m(ap.nz.urgentAdd, 'nz')} covers up to ${ap.nz.urgentMaxDocs} documents.` },
        { q: 'Does the FCDO refund the fee if my document is refused?', a: 'No. The GOV.UK page states that if your document cannot be legalised you will not be refunded. Check that the document is an original or a properly certified copy, and that the signature on it is one the office can verify, before you send it.' },
      ];
    },
    body: (h) => {
      const { ap, apTable, readOn } = K(h);
      return `<h2>Apostille fees, authority by authority</h2>
${apTable('Apostille of one document, standard service')}
<p>The amounts are the state's own fee. They leave out what you may pay before reaching the counter: a notary who certifies a copy or a signature, a translation, and the post. Agencies that offer to "handle" the apostille charge their own service on top of the fee in the table, which they pay to the same office.</p>
<h2>United Kingdom: paper or e-Apostille</h2>
<p>The ${h.src('fcdo', 'GOV.UK legalisation page')} offers four services. Two are open to everyone: the standard paper service at ${h.m(ap.uk.paper, 'uk')} a document and the e-Apostille at ${h.m(ap.uk.e, 'uk')}. Two are for registered businesses only: a next-day service at ${h.m(ap.uk.nextDay, 'uk')} and a same-day service at ${h.m(ap.uk.urgent, 'uk')} that must be approved by email beforehand. The e-Apostille is for documents in electronic form, on the conditions set out on that page; it cannot be used for civil registration certificates. Paper documents come back by courier: ${h.m(ap.uk.courier.uk, 'uk')} to a UK address, ${h.m(ap.uk.courier.europe, 'uk')} to Europe and ${h.m(ap.uk.courier.world, 'uk')} to the rest of the world, for each 1.5 kg parcel.</p>
<h2>Canada: federal office or province</h2>
<p>Canada joined the Convention on ${h.date(h.P.hague.canadaSince)}. Since then, ${h.src('gacReq', 'Global Affairs Canada')} apostilles federal documents and those issued or notarized in Manitoba, New Brunswick, Newfoundland and Labrador, the Northwest Territories, Nova Scotia, Nunavut, Prince Edward Island and Yukon, free of charge and with no faster service. Alberta, British Columbia, Ontario, Quebec and Saskatchewan have their own authority and their own fee. A document notarized in Alberta, Ontario or Saskatchewan goes to that province wherever it was first issued; in British Columbia and Quebec the province handles a notarized document only if the original was issued there. Ontario has two prices: ${h.m(ap.ca.provinces.on.notarized, 'ca')} for a notarized document and ${h.m(ap.ca.provinces.on.official, 'ca')} for a government, court or degree document.</p>
<h2>Ireland, Australia and New Zealand</h2>
<p>Ireland's ${h.src('dfaIe', 'Department of Foreign Affairs')} charges the same ${h.m(ap.ie.fee, 'ie')} for an apostille and for an authentication, and includes return postage to Irish and overseas addresses. Australia's DFAT charges ${h.m(ap.au.fee, 'au')} for either, under a form in force since ${h.date(ap.au.since)}; its fees follow the consumer price index each 1 January, and the 2027 amount was not published on ${readOn}. New Zealand's Department of Internal Affairs charges ${h.m(ap.nz.fee, 'nz')} for an apostille, on paper or by email, and ${h.m(ap.nz.authentication, 'nz')} for an authentication for a country outside the Convention.</p>
<h2>Is an apostille the right step?</h2>
<p>Only if the destination country is a party to the Convention. For the others the route has a second step at the embassy: the ${h.a('legalise-documents', 'legalisation page')} works it out. If the document is a British birth certificate, the ${h.a('apostille-british-birth-certificate', 'combined total')} adds the certificate, the apostille and the courier.</p>`;
    },
  },
});
