import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'statutory-declaration', group: 'decl', order: 1, mini: 'decl', next: 'statutory-declaration-form',
  related: ['statutory-declaration-form', 'online-stat-dec', 'stat-dec-for-sick-leave', 'certify-documents'],
  sources: ['ewOathFees', 'sda1835', 'niCourtFees', 'ieOathFees', 'sda1938', 'onCommissioner', 'auSdAct', 'auSdRegs', 'nzStatdec'],
  en: {
    slug: 'statutory-declaration', nav: 'Statutory declaration', card: 'Who can witness a statutory declaration and what they are allowed to charge.',
    title: 'Statutory Declaration: Who Can Witness It and the Fee',
    description: 'Statutory declaration: who can witness it in the UK, Ireland, Canada, Australia and New Zealand, and the regulated fee where one exists, with exhibits.',
    h1: 'Statutory declaration: who can witness it, and the fee',
    intro: 'A statutory declaration is a written statement you declare to be true before an authorised person: see who, and the fee, where you are.',
    resume: (h) => {
      const { decl, M } = K(h);
      return `A statutory declaration is a written statement that you solemnly declare to be true in front of a person the law authorises to receive it. Lying in one is an offence, which is why offices accept it in place of documents you cannot produce. Two of the five countries regulate what the witness may charge. In England and Wales a commissioner for oaths, in practice any solicitor, charges ${h.m(decl.ew.perPerson, 'uk')} for each person making the declaration and ${h.m(decl.ew.perExhibit, 'uk')} for each exhibit, under an Order of 1993: a declaration with three exhibits costs ${h.m(M.declarationFee('ew', 1, 3).total!, 'uk')}. In Ireland the fee is ${h.m(decl.ie.perPerson, 'ie')} for the declaration and ${h.m(decl.ie.perExhibit, 'ie')} for each exhibit, with a ceiling of ${h.m(decl.ie.exhibitCap, 'ie')} for all the exhibits. In Northern Ireland the court office takes a declaration for ${h.m(decl.ni.courtOffice, 'uk')}. In Canada, Australia and New Zealand no fee is set by the texts we read: an Australian Commonwealth declaration can be witnessed by any person on a long list of occupations, or made online with no witness at all.`;
    },
    faqs: (h) => {
      const { decl } = K(h);
      return [
        { q: 'Who can witness a statutory declaration in the UK?', a: `Under section 18 of the Statutory Declarations Act 1835: ${decl.sc.who}. In practice people go to a solicitor, who is a commissioner for oaths, or to a notary. In England and Wales the solicitor's fee is fixed at ${h.m(decl.ew.perPerson, 'uk')} a person and ${h.m(decl.ew.perExhibit, 'uk')} an exhibit.` },
        { q: 'Who can witness a statutory declaration in Australia?', a: `For a Commonwealth declaration, ${decl.au.who}, and any legal practitioner on the roll. The list is Schedule 1 of the Statutory Declarations Regulations 2023. A declaration for a state purpose follows that state's own list, which may differ.` },
        { q: 'What is an exhibit, and why does it change the fee?', a: `An exhibit is a document attached to the declaration and referred to in it, for example a bank statement or a photograph. The witness marks each one. In England and Wales each exhibit adds ${h.m(decl.ew.perExhibit, 'uk')}; in Ireland ${h.m(decl.ie.perExhibit, 'ie')}, up to ${h.m(decl.ie.exhibitCap, 'ie')} in all.` },
        { q: 'Is a statutory declaration the same as an affidavit?', a: 'No. An affidavit is sworn or affirmed for use in court proceedings. A statutory declaration is declared, not sworn, and is used outside court, for example to confirm a change of name, a lost document or a fact an office cannot check. The regulated fees in England and Wales and in Ireland are the same for both.' },
      ];
    },
    body: (h) => {
      const { decl, readOn, M } = K(h);
      const ew = (x: number) => h.m(M.declarationFee('ew', 1, x).total!, 'uk'); const ie = (x: number) => h.m(M.declarationFee('ie', 1, x).total!, 'ie');
      return `<h2>Statutory declaration fee: where the law sets it</h2>
${h.table(['Exhibits attached', 'England and Wales', 'Ireland'], [0, 1, 3, 5, 15, 20].map((x) => [x === 0 ? 'None' : String(x), ew(x), ie(x)]), `One person making the declaration. Regulated fees read on ${readOn}`, ['l', 'r', 'r'])}
<p>The English figures come from the ${h.src('ewOathFees', 'Commissioners for Oaths (Fees) Order 1993')}, which legislation.gov.uk shows only in its original version: a later amendment not yet carried into the online text cannot be ruled out, though solicitors charge these amounts in practice. The Irish figures come from a ${h.src('ieOathFees', 'schedule published by the Supreme Court')}, which shows no date of effect. In both countries the fee belongs to the person who takes the declaration, and it is the same whether the document has one page or twenty.</p>
<h2>Who can take the declaration</h2>
${h.table(['Country', 'Authorised persons', 'Regulated fee'], [
  ['England and Wales', decl.ew.who, `${h.m(decl.ew.perPerson, 'uk')} + ${h.m(decl.ew.perExhibit, 'uk')} an exhibit`],
  ['Scotland', decl.sc.who, 'none read'],
  ['Northern Ireland', decl.ni.who, `${h.m(decl.ni.courtOffice, 'uk')} at the court office`],
  ['Ireland', decl.ie.who, `${h.m(decl.ie.perPerson, 'ie')} + ${h.m(decl.ie.perExhibit, 'ie')} an exhibit`],
  ['Canada', decl.ca.who, 'none set'],
  ['Australia (Commonwealth)', decl.au.who, 'none set'],
  ['New Zealand', decl.nz.who, 'none set'],
], `Read on the Acts and official pages on ${readOn}`, ['l', 'l', 'r'])}
<p>In Northern Ireland the ${h.m(decl.ni.courtOffice, 'uk')} is what the Court of Judicature charges when its own office takes an affidavit, an affirmation or a declaration; we did not find the fee of a private commissioner on an official page. Ontario's page says only that a fee may be charged, and every Ontario lawyer and paralegal is a commissioner by office. New Zealand's government page warns that you may have to pay a solicitor or a notary, and lists justices of the peace, court registrars and members of Parliament as the other choices.</p>
<h2>Australia: three ways to sign, none with a set fee</h2>
<p>Since the amendments in force from ${h.date(h.P.sources.auSdAct.published)}, a Commonwealth statutory declaration can be made on paper before a witness, by video link with a witness, or digitally through myGov with no witness, after an identity check on at least ${decl.au.idDocs} documents. Neither the ${h.src('auSdAct', 'Act')} nor the ${h.src('auSdRegs', 'Regulations')} sets a fee. The ${h.a('online-stat-dec', 'online declaration page')} says where each method is allowed.</p>
<h2>Before you go</h2>
<ol><li>Do not sign beforehand: you sign in front of the person who takes the declaration.</li><li>Bring identification, and every exhibit mentioned in the text.</li><li>Use the right wording: the ${h.a('statutory-declaration-form', 'form page')} says which form applies.</li><li>Ask the price when you book, wherever no fee is regulated.</li></ol>
<p>Employees in Australia asked to prove a day of illness will find their case on the ${h.a('stat-dec-for-sick-leave', 'sick leave page')}.</p>`;
    },
  },
});
