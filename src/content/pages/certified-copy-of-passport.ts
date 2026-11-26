import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'certified-copy-of-passport', group: 'abroad', order: 4, mini: 'passport', next: 'certify-documents',
  related: ['certify-documents', 'apostille', 'legalise-documents', 'statutory-declaration'],
  sources: ['ukCertify', 'ieCertify', 'onCommissioner', 'vicCertified', 'nzName', 'nzApostilleForm', 'fcdo', 'dfaIe', 'gacReq', 'dfatForm'],
  en: {
    slug: 'certified-copy-of-passport', nav: 'Certified copy of a passport', card: 'Who can certify a copy of your passport, and the route when it goes abroad.',
    title: 'Certified Copy of Passport: Who Can Certify and the Cost',
    description: 'Certified copy of a passport: who may certify it in the UK, Ireland, Canada, Australia and New Zealand, the words to write, and the notary route for abroad.',
    h1: 'Certified copy of a passport: who signs it, and what it costs',
    intro: 'A certified copy of a passport is a photocopy signed by someone allowed to confirm it matches the original: see who, where you are.',
    resume: (h) => {
      const { cy, ap } = K(h);
      return `A certified copy of a passport is a photocopy on which an authorised person has written that it is a true copy of the original they have seen, then signed and dated it. No government in the five countries sets a price for that signature: the person may charge or not. In the United Kingdom the copy can be certified by ${cy.uk.who}, but not by ${cy.uk.not}. In Australia the list read on the Victorian government page includes pharmacists, nurses, police officers, justices of the peace and bank officers with 5 years of service, and the copy must be certified in person. In New Zealand a justice of the peace does it. The rule changes when the copy is going to another country. The foreign authority will usually want a notary public's certificate and an apostille on top, and that second step has an official fee: ${h.m(ap.uk.paper, 'uk')} in the United Kingdom, ${h.m(ap.ie.fee, 'ie')} in Ireland, ${h.m(ap.au.fee, 'au')} in Australia and ${h.m(ap.nz.fee, 'nz')} in New Zealand, where the copy must be certified by a notary and not by a justice of the peace.`;
    },
    faqs: (h) => {
      const { cy, ap } = K(h);
      return [
        { q: 'Can a family member certify a copy of my passport?', a: `Not in the United Kingdom: GOV.UK excludes ${cy.uk.not}. The certifier must be a professional person or someone well respected in the community. Organisations elsewhere apply similar rules, and the body asking for the copy can add its own, so read its instructions before choosing who signs.` },
        { q: 'What must be written on a certified copy of a passport?', a: `In the United Kingdom and in Victoria the wording is "${cy.uk.wording}", followed by the certifier's signature and the date. The organisation that asks for the copy may also want the certifier's printed name, occupation and contact details, so that it can check who signed.` },
        { q: 'How much does a notary charge to certify a passport copy?', a: 'Notaries set their own fees, and no office on this page publishes a scale for them. New Zealand\'s Department of Internal Affairs simply notes that fees vary between notaries. Ask for the price when you book, and ask whether the notary can also send the copy for its apostille.' },
        { q: 'Does a certified passport copy for abroad need an apostille?', a: `Usually, when a foreign authority, bank or notary asks for it. The apostille confirms the notary's signature and costs ${h.m(ap.uk.paper, 'uk')} in the United Kingdom or ${h.m(ap.ca.provinces.on.notarized, 'ca')} in Ontario for a notarized document. If the destination is outside the Apostille Convention, the embassy adds its own legalisation after that.` },
      ];
    },
    body: (h) => {
      const { cy, ap, readOn } = K(h);
      return `<h2>Certified copy of a passport: who can certify it</h2>
${h.table(['Country', 'Who can certify', 'Official fee'], [
  ['United Kingdom', cy.uk.who, 'none set'],
  ['Ireland', cy.ie.who, 'none set'],
  ['Canada', cy.ca.who, 'none set'],
  ['Australia', cy.au.who, 'none set'],
  ['New Zealand', cy.nz.who, 'none set'],
], `Read on the official pages on ${readOn}`, ['l', 'l', 'l'])}
<p>Two of these lists need a caveat. The Irish list comes from a ${h.src('ieCertify', 'gov.ie page')} written for one government scheme; Ireland has no single list set by law, and a bank or a passport office may publish its own. The Australian list is the one on the ${h.src('vicCertified', 'Victorian government page')}; other states publish theirs, and the Commonwealth page was not readable on the day we checked.</p>
<h2>In the same country: follow the instructions of whoever asks</h2>
<p>A bank, a landlord, an employer or a licensing body that asks for a certified copy almost always says who may certify it. That instruction overrides any general list. The ${h.src('ukCertify', 'GOV.UK guidance')} gives the default in the United Kingdom: a person of good standing who is not related to you, does not live at your address and is not in a relationship with you. It also says plainly that the person certifying the document may charge you a fee.</p>
<h2>For another country: notary, then apostille</h2>
<p>A foreign authority cannot check the signature of a British teacher or an Australian pharmacist. It can check an apostille, and an apostille can only be placed on a signature the issuing state knows, in practice that of a notary public. So the route is: the notary certifies the copy, then the state office adds the apostille.</p>
${h.table(['Country', 'Office', 'Apostille on the notarized copy'], [
  ['United Kingdom', ap.uk.office, `${h.m(ap.uk.paper, 'uk')} plus courier`],
  ['Ireland', ap.ie.office, h.m(ap.ie.fee, 'ie')],
  ['Canada, Ontario', ap.ca.provinces.on.office, h.m(ap.ca.provinces.on.notarized, 'ca')],
  ['Canada, federal office', ap.ca.office, 'no fee'],
  ['Australia', ap.au.office, h.m(ap.au.fee, 'au')],
  ['New Zealand', ap.nz.office, h.m(ap.nz.fee, 'nz')],
], `Official fees read on ${readOn}`, ['l', 'l', 'r'])}
<p>New Zealand's form is explicit: for an apostille, do not have the copy certified by a justice of the peace or a solicitor; it must be a New Zealand notary public. In Canada the office depends on where the notary practises: a copy notarized in Alberta, Ontario or Saskatchewan goes to that province.</p>
<h2>Check before you pay</h2>
<p>Ask the recipient three things: who may certify, how recent the certification must be, and whether a scan is accepted or the paper must travel. A copy certified by the wrong person is refused, and the notary's fee is not refunded. For documents other than a passport, including certificates that the registry can simply issue again, see ${h.a('certify-documents', 'who can certify a copy')}; for the second step in detail, see ${h.a('apostille', 'apostille fees')}.</p>`;
    },
  },
});
