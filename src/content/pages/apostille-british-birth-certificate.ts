import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'apostille-british-birth-certificate', group: 'abroad', order: 3, mini: 'ukbirth', next: 'apostille',
  related: ['replacement-birth-certificate', 'apostille', 'legalise-documents', 'marriage-certificate'],
  sources: ['groOrder', 'nrsOrder', 'spOrder', 'groni', 'fcdo'],
  en: {
    slug: 'apostille-british-birth-certificate', nav: 'Apostille a British birth certificate', card: 'Certificate, apostille and courier added up for a British birth certificate.',
    title: 'Apostille British Birth Certificate: Total Cost in 2026',
    description: 'Apostille on a British birth certificate: the certificate from the GRO, NRS or GRONI, the FCDO paper apostille and the return courier, added up, with the times.',
    h1: 'Apostille on a British birth certificate: the full cost',
    intro: 'To apostille a British birth certificate you pay the register office, then the Foreign Office and its courier: see the total for your case.',
    resume: (h) => {
      const { cert, ap, M } = K(h);
      const ex = M.ukBirthApostille('ew', { returnTo: 'europe' });
      return `Getting an apostille on a British birth certificate takes two orders and three payments. First the certificate itself, from the General Register Office for a birth in England or Wales at ${h.mj(cert.ew.all.fee, 'ew')}, from National Records of Scotland, or from the General Register Office for Northern Ireland at ${h.mj(cert.ni.all.fee, 'ni')}. Then the apostille from the Foreign, Commonwealth and Development Office (FCDO) Legalisation Office, at ${h.m(ap.uk.paper, 'uk')} on paper: the cheaper e-Apostille is not available for birth certificates. Last, the courier that returns the document: ${h.m(ap.uk.courier.uk, 'uk')} to a UK address, ${h.m(ap.uk.courier.europe, 'uk')} to Europe or ${h.m(ap.uk.courier.world, 'uk')} to the rest of the world. <!--ex-->For someone born in England who needs the certificate in Spain for a wedding, the official total is ${h.m(ex.total, 'uk')} with the standard services, and the wait is the certificate's few days plus up to 25 working days at the FCDO.<!--/ex--> Paying ${h.mj(cert.ew.all.urgent, 'ew')} for a priority certificate speeds up the first step only; the apostille has no faster service for private individuals.`;
    },
    faqs: (h) => {
      const { cert, ap } = K(h);
      return [
        { q: 'Can the FCDO apostille my old birth certificate?', a: 'The FCDO legalises a document when it can verify the signature, stamp or seal on it, and a certificate issued by the register office carries one. If your original is worn, or you prefer to keep it, order a new certificate for the purpose. Ask the authority abroad first whether it wants a certificate issued recently.' },
        { q: 'Why can I not use the cheaper e-Apostille?', a: `Because the FCDO excludes birth, death, marriage, civil partnership and adoption certificates, and every other General Register Office document, from the e-Apostille service. Those documents take the paper service at ${h.m(ap.uk.paper, 'uk')}. The e-Apostille at ${h.m(ap.uk.e, 'uk')} is for documents signed electronically, for example by a notary.` },
        { q: 'How long does the whole process take?', a: `Count the certificate, then the post to the FCDO, then usually up to 25 working days, then the courier back. A priority certificate, at ${h.mj(cert.ew.all.urgent, 'ew')} in England and Wales or ${h.mj(cert.ni.all.urgent, 'ni')} in Northern Ireland, saves a few days at the start. The faster FCDO services are open to registered businesses only.` },
        { q: 'Do I need to translate the certificate as well?', a: 'That is for the authority abroad to say. Many ask for a sworn translation of both the certificate and the apostille, made after the apostille is attached. Neither the register office nor the FCDO translates documents, and the translation is not included in any fee on this page.' },
      ];
    },
    body: (h) => {
      const { cert, ap, readOn, M } = K(h);
      const row = (n: 'ew' | 'sc' | 'ni', to: 'uk' | 'europe' | 'world') => h.m(M.ukBirthApostille(n, { returnTo: to }).total, 'uk');
      return `<h2>Apostille on a British birth certificate: totals by nation and destination</h2>
${h.table(['Birth registered in', 'Returned to a UK address', 'Returned to Europe', 'Rest of the world'], (['ew', 'sc', 'ni'] as const).map((n) => [M.jurName(n), row(n, 'uk'), row(n, 'europe'), row(n, 'world')]), `One standard certificate, one paper apostille, one courier parcel. Official fees read on ${readOn}`, ['l', 'r', 'r', 'r'])}
<p>The Scottish line uses the price on the National Records of Scotland page, ${h.mj(cert.sc.all.fee, 'sc')}; the ScotlandsPeople page showed ${h.mj(cert.sc.alt.fee, 'sc')} on the same day, and postage is added to either.</p>
<h2>Step 1: the certificate</h2>
<p>Order from the office of the nation where the birth was registered. The General Register Office sends a certificate 4 days after an order that gives the index reference; without the reference it adds ${h.mj(cert.ew.all.noIndexAdd, 'ew')} and takes 15 working days. Northern Ireland issues most standard orders by the fifth full working day. You can have the certificate posted to yourself and forward it, which lets you check the details before the apostille is attached to them.</p>
<h2>Step 2: the apostille</h2>
<p>Apply on the ${h.src('fcdo', 'GOV.UK legalisation service')}, pay ${h.m(ap.uk.paper, 'uk')} and the courier, then post the certificate to the Legalisation Office. The office checks the registrar's signature and attaches the apostille to the certificate. If it cannot confirm the signature, the document comes back without an apostille and the fee is kept: this is the main reason to send a certificate issued by the register office and nothing else.</p>
<h2>Step 3: the return</h2>
<p>The courier fee is per parcel of 1.5 kg, not per document: two certificates apostilled together travel back for one fee. The FCDO states that it currently cannot return documents to Russia, Ukraine or Belarus. For a wedding abroad, ask the foreign registrar how recent the certificate must be before you start, because the whole chain takes more than five weeks with the standard services.</p>
<h2>Two certificates, or a destination outside the Convention</h2>
<p>Each certificate needs its own apostille, so a couple both born in England pay the certificate and apostille fees twice and the courier once. If the destination is not a party to the Apostille Convention, the FCDO step is the same but the embassy adds a second one: the ${h.a('legalise-documents', 'legalisation page')} shows the route. For other documents and other countries, see ${h.a('apostille', 'all apostille fees')}.</p>`;
    },
  },
});
