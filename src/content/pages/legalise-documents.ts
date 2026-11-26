import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'legalise-documents', group: 'abroad', order: 2, mini: 'legalise', next: 'apostille',
  related: ['apostille', 'certified-copy-of-passport', 'certify-documents', 'apostille-british-birth-certificate'],
  sources: ['hcch', 'fcdo', 'dfaIe', 'gacReq', 'onApostille', 'dfatForm', 'nzApostilleForm', 'nzOverseas'],
  en: {
    slug: 'legalise-documents', nav: 'Legalise documents', card: 'Apostille only, or authentication then the embassy: the route for your destination.',
    title: 'Legalise Documents: Apostille or Embassy Legalisation',
    description: 'How to legalise documents for another country: when an apostille is enough, when the embassy must add its stamp, and the official fee of the first step.',
    h1: 'Legalise documents for another country: your route',
    intro: 'To legalise documents you follow one of two routes, set by the destination country: answer one question to see yours.',
    resume: (h) => {
      const { ap } = K(h);
      return `To legalise a document means to have its signature and seal confirmed so that another country accepts it. Which route applies depends on one fact: whether the destination country is a party to the Apostille Convention, a treaty with ${h.P.hague.parties} contracting parties on the day we read the list. If it is, a single certificate from the issuing state, the apostille, is enough: ${h.m(ap.uk.paper, 'uk')} in the United Kingdom, ${h.m(ap.ie.fee, 'ie')} in Ireland, ${h.m(ap.au.fee, 'au')} in Australia, ${h.m(ap.nz.fee, 'nz')} in New Zealand, and nothing at Global Affairs Canada. If it is not, the same office authenticates the document, at ${h.m(ap.nz.authentication, 'nz')} in New Zealand and at the apostille price elsewhere, and the embassy or consulate of the destination country then adds its own legalisation, at a fee it sets itself. Spain, the destination in the example, has been a party since ${h.date(h.P.hague.spainSince)}, so a document for Spain needs the apostille only. The United Arab Emirates, by contrast, was not on the list we read.`;
    },
    faqs: (h) => {
      const { ap } = K(h);
      return [
        { q: 'How do I know if a country accepts apostilles?', a: 'Look it up on the status table of the Apostille Convention published by the Hague Conference (HCCH), linked in the sources of this page. A country listed there with a date of entry into force accepts apostilles from the other parties.' },
        { q: 'What is the difference between an apostille and an authentication?', a: `Both confirm the signature on a public document, and both come from the same office. The apostille is final for Convention countries. An authentication is the first of two steps for the others: the embassy of the destination must legalise the document after it. New Zealand prices them differently, ${h.m(ap.nz.fee, 'nz')} and ${h.m(ap.nz.authentication, 'nz')}; Australia and Ireland charge the same for both.` },
        { q: 'How much does embassy legalisation cost?', a: 'Each embassy or consulate sets its own fee. This site reads only the fees of the five issuing states, so it gives no embassy figure. Ask the embassy before you start: some also require a translation or a notary\'s certificate first.' },
        { q: 'Does Canada issue apostilles?', a: `Yes, since the Convention entered into force for Canada on ${h.date(h.P.hague.canadaSince)}. Before that date every Canadian document needed authentication and then consular legalisation. Global Affairs Canada and the authorities of Alberta, British Columbia, Ontario, Quebec and Saskatchewan now issue apostilles.` },
      ];
    },
    body: (h) => {
      const { ap, readOn } = K(h);
      return `<h2>How to legalise documents: the two routes</h2>
${h.table(['', 'Destination in the Convention', 'Destination outside the Convention'], [
  ['Step 1', 'Apostille from the issuing state', 'Authentication by the issuing state'],
  ['Step 2', 'None', 'Legalisation by the embassy or consulate of the destination'],
  ['Official fee known in advance', 'Yes, in full', 'First step only'],
], 'The route is set by the destination country, not by the kind of document', ['l', 'l', 'l'])}
<p>The Convention replaced a chain of stamps with one certificate. Between two parties, the receiving country cannot ask for a consular stamp on top of the apostille. Outside the Convention the old chain remains: your own state confirms the signature of its official, then the destination's consulate confirms the signature of your state.</p>
<h2>What step 1 costs in each country</h2>
${h.table(['Issuing country', 'Apostille', 'Authentication (non-Convention destination)'], [
  ['United Kingdom', `${h.m(ap.uk.paper, 'uk')} paper, ${h.m(ap.uk.e, 'uk')} e-Apostille`, `${h.m(ap.uk.paper, 'uk')}: one legalisation service for every destination`],
  ['Ireland', h.m(ap.ie.fee, 'ie'), h.m(ap.ie.fee, 'ie')],
  ['Canada, federal office', 'no fee', 'no fee'],
  ['Australia', h.m(ap.au.fee, 'au'), h.m(ap.au.authentication, 'au')],
  ['New Zealand', h.m(ap.nz.fee, 'nz'), h.m(ap.nz.authentication, 'nz')],
], `Per document. Official fees read on ${readOn}`, ['l', 'r', 'r'])}
<p>In Canada the province replaces the federal office for documents from Alberta, British Columbia, Ontario, Quebec and Saskatchewan, each at its own fee; the ${h.a('apostille', 'apostille page')} lists them. New Zealand notes that an authentication for certain countries has no set processing time, while an apostille is processed within 15 working days.</p>
<h2>Before step 1: is the document ready?</h2>
<p>The office can only confirm a signature it knows. An original certificate from a register office or a court order carries such a signature. A photocopy, a diploma from a private school, a power of attorney or a company paper usually does not: it must first be certified or signed before a notary public, whose signature the office then confirms. New Zealand says so in plain words: a copy sent for an apostille must be certified by a New Zealand notary public, not by a justice of the peace or a solicitor. The ${h.a('certified-copy-of-passport', 'passport copy page')} follows that route for the most common case.</p>
<h2>Order of the steps</h2>
<ol><li>Ask the authority abroad exactly which document it wants, how recent, and whether it needs a translation.</li><li>Check the destination on the HCCH status table.</li><li>Get the original, or have the copy certified by a notary.</li><li>Send it to the issuing state's office for the apostille or the authentication.</li><li>Outside the Convention only: take it to the destination's embassy or consulate.</li></ol>
<p>Where a translation is asked for, it is often made after the apostille, so that the apostille is translated too; the receiving authority decides.</p>`;
    },
  },
});
