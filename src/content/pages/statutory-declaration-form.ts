import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'statutory-declaration-form', group: 'decl', order: 2, mini: 'declform', next: 'online-stat-dec',
  related: ['statutory-declaration', 'online-stat-dec', 'change-of-name-deed', 'stat-dec-for-sick-leave'],
  sources: ['sda1835', 'deedEnrol', 'sda1938', 'onCommissioner', 'auSdAct', 'auSdRegs', 'vicStatdecs', 'nzStatdec'],
  en: {
    slug: 'statutory-declaration-form', nav: 'Statutory declaration form', card: 'Which statutory declaration form applies to you: Commonwealth, state, or the Act\'s wording.',
    title: 'Statutory Declaration Form: Which One You Need to Use',
    description: 'Statutory declaration form by country: Commonwealth or state form in Australia, the wording of the 1835 and 1938 Acts in the UK and Ireland, form LOC021.',
    h1: 'Statutory declaration form: which one applies to you',
    intro: 'The right statutory declaration form depends on the country and on who asked for the declaration: answer to see which one to use.',
    resume: (h) => {
      const { decl } = K(h);
      return `There is no universal statutory declaration form. The one to use depends on the law under which the declaration is made, and that follows from who asked for it. In Australia the first question is whether the body is federal or belongs to a state. A Commonwealth declaration is made under the Statutory Declarations Act 1959, on the Commonwealth form, and can be signed on paper, by video link, or digitally through myGov after an identity check on at least ${decl.au.idDocs} documents. A declaration for a state body or a state court uses that state's own form; Victoria publishes its form and allows it to be witnessed by audio visual link. In the United Kingdom there is no numbered government form for general use: the wording comes from the Statutory Declarations Act 1835, and the body asking often supplies a template. One exception is form LOC021, the statutory declaration filed to enrol a deed poll in England and Wales. Ireland uses the form scheduled to its Statutory Declarations Act 1938. New Zealand's government page explains how to make one and requires a signature face to face.`;
    },
    faqs: () => [
      { q: 'Can I use a Commonwealth statutory declaration form for a state matter?', a: 'Use the form of the law under which the declaration is required. A state or territory body, or a state court, normally expects its own state form, and a Commonwealth body expects the Commonwealth form. When the request does not say, ask the body before signing: a declaration on the wrong form can be refused.' },
      { q: 'Is there an official statutory declaration form in the UK?', a: 'Not a single numbered one. Section 18 of the Statutory Declarations Act 1835 allows a declaration to be made before a justice of the peace, a notary public or another officer authorised to administer an oath, in the form set out in the Schedule to the Act. Government departments publish their own templates for particular uses, such as form LOC021 for enrolling a deed poll.' },
      { q: 'Can I write a statutory declaration myself?', a: 'Yes. In every country on this page you, or anyone helping you, can write the statement. What the law fixes is the declaring clause and the way it is signed: in front of an authorised person, or in Australia through the approved online platform. Number the paragraphs, state facts you know yourself, and attach the documents you refer to as exhibits.' },
      { q: 'Where do I find the statutory declaration form for New Zealand?', a: 'Start from the New Zealand government page on making a statutory declaration, linked in the sources. It lists who can take it, namely a justice of the peace, a solicitor or notary public, a court registrar or deputy registrar, or a member of Parliament, and states that it must be signed in person.' },
    ],
    body: (h) => {
      const { decl, readOn } = K(h);
      return `<h2>Statutory declaration form by country</h2>
${h.table(['Where and for whom', 'Form', 'Law'], [
  ['Australia, a Commonwealth body', 'Commonwealth statutory declaration', 'Statutory Declarations Act 1959'],
  ['Australia, a Victorian body or court', 'Victorian statutory declaration', 'Oaths and Affirmations Act 2018 (Vic)'],
  ['Australia, another state or territory', 'That state\'s form', 'not read by us'],
  ['England and Wales, enrolling a deed poll', 'Form LOC021', 'Court enrolment rules'],
  ['United Kingdom, general use', 'Wording of the Schedule to the Act', 'Statutory Declarations Act 1835'],
  ['Ireland', 'Form scheduled to the Act', 'Statutory Declarations Act 1938'],
  ['New Zealand', 'See the government page', 'Oaths and Declarations Act 1957'],
  ['Canada', 'Form of the body asking', 'not read by us'],
], `Read on the Acts and official pages on ${readOn}`, ['l', 'l', 'l'])}
<h2>Australia: Commonwealth form or state form</h2>
<p>The ${h.src('auSdAct', 'Statutory Declarations Act 1959')} governs declarations made for Commonwealth purposes. Since the compilation of ${h.date(h.P.sources.auSdAct.published)} it offers three ways of signing: under the observation of a prescribed person in person, the same by video link, or through an approved online platform. The ${h.src('auSdRegs', 'Regulations of 2023')} name myGov as that platform and list the persons before whom a declaration may be made.</p>
<p>State matters are different. The ${h.src('vicStatdecs', 'Victorian government page')}, reviewed on ${h.date(h.P.sources.vicStatdecs.published)}, publishes the Victorian form and says it can be completed in person or online, with a statement on the document when it was witnessed by audio visual link. We read no other state's page, so the tool points to the state's justice department without naming a form.</p>
<h2>United Kingdom and Ireland: the Act gives the words</h2>
<p>The ${h.src('sda1835', '1835 Act')} still applies across the United Kingdom. A declaration begins with the declarant's name and address, sets out the facts in numbered paragraphs, and ends with the statutory clause by which the declarant solemnly and sincerely declares them true, by virtue of the Act. In Ireland the ${h.src('sda1938', '1938 Act')} lists who may take the declaration: ${decl.ie.who}. Where an office has its own template, as HM Courts does with form LOC021 for a ${h.a('change-of-name-deed', 'deed poll')}, use it: it contains the same clause with the right headings.</p>
<h2>New Zealand and Canada</h2>
<p>New Zealand's ${h.src('nzStatdec', 'government page')} explains how to make the declaration and who can take it, and rules out e-signatures and video calls. We could not read the text of the 1957 Act itself, which was blocked on ${readOn}. For Canada we read no Canada-wide form on an official page: federal and provincial bodies supply their own, and the person who takes it is ${decl.ca.who}.</p>
<h2>Filling it in</h2>
<ol><li>Copy the heading and the declaring clause exactly as the form gives them.</li><li>Write the facts in short numbered paragraphs, in the first person.</li><li>Refer to each attached document as an exhibit and bring it with you.</li><li>Leave the signature blank until you are in front of the witness, or in the online platform.</li></ol>
<p>What the witness may charge is on the ${h.a('statutory-declaration', 'witness fee page')}; whether you can avoid the trip is on the ${h.a('online-stat-dec', 'online declaration page')}.</p>`;
    },
  },
});
