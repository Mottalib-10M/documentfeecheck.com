import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'certify-documents', group: 'abroad', order: 5, mini: 'certify', next: 'certified-copy-of-passport',
  related: ['certified-copy-of-passport', 'replacement-birth-certificate', 'statutory-declaration', 'apostille'],
  sources: ['ukCertify', 'ieCertify', 'onCommissioner', 'vicCertified', 'nzName', 'groOrder', 'nswFees', 'nzBirth'],
  en: {
    slug: 'certify-documents', nav: 'Certify documents', card: 'Who can certify a copy of a document, and when a new official copy is the better buy.',
    title: 'Certify Documents: Who Can Certify a Copy, Free or Paid',
    description: 'Who can certify documents in the UK, Ireland, Canada, Australia and New Zealand, what they write on the copy, and when a new official certificate costs less.',
    h1: 'Certify documents: who can sign a true copy',
    intro: 'To certify documents, a person the recipient trusts signs a photocopy as true to the original: choose your country and the document.',
    resume: (h) => {
      const { cy, cert } = K(h);
      return `To certify a document is to have someone write on a photocopy that it is a true copy of the original they have seen. No law in the five countries fixes a price: the certifier may charge, or not. In the United Kingdom, GOV.UK accepts ${cy.uk.who}, and excludes ${cy.uk.not}. In Ireland a government list names ${cy.ie.who}. In Australia the Victorian list runs from pharmacists and nurses to police officers and justices of the peace, and certification must be done in person, never online. In New Zealand a justice of the peace is the usual witness. For one kind of document there is an official alternative: a birth, marriage or death certificate can simply be ordered again from the register office, and the new certificate is an original. That costs ${h.mj(cert.ew.all.fee, 'ew')} in England and Wales, ${h.mj(cert.ie.all.fee, 'ie')} in Ireland, ${h.mj(cert.nsw.all.fee, 'nsw')} in New South Wales and ${h.mj(cert.nz.birth.fee, 'nz')} in New Zealand, often less trouble than finding a certifier the recipient accepts.`;
    },
    faqs: (h) => {
      const { cy, cert } = K(h);
      return [
        { q: 'Who can certify documents for free?', a: `Anyone on the accepted list who agrees to. GOV.UK names ${cy.uk.who}, and notes only that the person may charge a fee. Justices of the peace are on the Australian and New Zealand lists. New Zealand's government warns that you may have to pay for a solicitor or a notary.` },
        { q: 'Can documents be certified online or by video call?', a: 'Not in Victoria: the state government page says copies of documents cannot be certified online, because the certifier must compare the copy with the original in their hands. We found no official page in the other countries that allows it. If the recipient accepts an electronic process of its own, it will say so.' },
        { q: 'Should I certify a copy of a birth certificate or order a new one?', a: `Compare the two. A new certificate costs ${h.mj(cert.ew.all.fee, 'ew')} in England and Wales or ${h.mj(cert.on.birth.fee, 'on')} in Ontario and is accepted everywhere an original is. A certified photocopy may cost nothing, but the recipient may refuse it. For anything going abroad, order the new certificate.` },
        { q: 'What does the certifier write on the copy?', a: `GOV.UK and the Victorian government give the same sentence: "${cy.uk.wording}". The certifier signs and dates it. The recipient may ask for more, such as the certifier's printed name, occupation and phone number, so check its form.` },
      ];
    },
    body: (h) => {
      const { cy, cert, readOn, M } = K(h);
      return `<h2>Who can certify documents, country by country</h2>
<h3>United Kingdom</h3>
<p>The ${h.src('ukCertify', 'GOV.UK page on certifying a document')} asks for a professional person or someone well respected in the community, and gives examples: ${cy.uk.who}. The person must not be ${cy.uk.not}. They write "${cy.uk.wording}" on the copy.</p>
<h3>Ireland</h3>
<p>There is no general Irish rule. A ${h.src('ieCertify', 'gov.ie page')}, updated on ${h.date(cy.ie.pageDate)} for one government scheme, lists ${cy.ie.who}. A body that asks for certified copies may publish its own list, and that list is the one to follow.</p>
<h3>Canada</h3>
<p>A certified true copy is made by ${cy.ca.who}. The ${h.src('onCommissioner', 'Ontario page on finding a notary public')} notes that a fee may be charged for the service. We read the Ontario page only; ask the recipient who it accepts in another province.</p>
<h3>Australia</h3>
<p>The ${h.src('vicCertified', 'Victorian government list')} includes ${cy.au.who}. The certifier must see the original, so it is done face to face.</p>
<h3>New Zealand</h3>
<p>The government describes a certified copy as a photocopy that has been stamped or endorsed by ${cy.nz.who.replace('a witness who stamps or endorses the photocopy, for example ', 'a witness, for example ')}.</p>
<h2>Civil certificates: a new original instead of a certified copy</h2>
${h.table(['Register office', 'New birth certificate', 'Time'], (['ew', 'ni', 'ie', 'on', 'bc', 'nsw', 'vic', 'nz'] as const).map((j) => { const r = M.certCost(j, 'birth'); return [`${M.jurName(j)}: ${r.office}`, h.mj(r.total, j), r.time.charAt(0).toUpperCase() + r.time.slice(1)]; }), `Standard service. Official fees read on ${readOn}`, ['l', 'r', 'l'])}
<p>A certificate printed by the register office carries the registrar's own signature or seal. A photocopy of it, even well certified, is one step removed, and some recipients, foreign authorities above all, will not take it. When the document is a birth, marriage or death certificate, the price of a second original is known in advance and usually modest: see the pages for ${h.a('replacement-birth-certificate', 'birth')}, ${h.a('marriage-certificate', 'marriage')} and ${h.a('death-certificate', 'death')} certificates. Scotland's price is on those pages, with its two official figures.</p>
<h2>Identity documents and everything else</h2>
<p>A passport or driving licence cannot be issued twice, so a certified copy is the only way to send one without parting with it; the ${h.a('certified-copy-of-passport', 'passport copy page')} covers the case, including the notary and apostille needed abroad. For a diploma, a bank statement or a utility bill, start from the recipient's instructions, and ask the issuer whether it can supply a certified copy itself.</p>
<h2>Three checks before the appointment</h2>
<ol><li>Take the original and the photocopy: the certifier must see both.</li><li>Ask whether every page must be certified or only the first.</li><li>Ask how old the certification may be.</li></ol>`;
    },
  },
});
