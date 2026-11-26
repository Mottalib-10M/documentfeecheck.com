import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'online-stat-dec', group: 'decl', order: 3, mini: 'onlinedecl', next: 'statutory-declaration',
  related: ['statutory-declaration', 'statutory-declaration-form', 'stat-dec-for-sick-leave', 'certify-documents'],
  sources: ['auSdAct', 'auSdRegs', 'vicStatdecs', 'nzStatdec', 'sda1835', 'sda1938'],
  en: {
    slug: 'online-stat-dec', nav: 'Online stat dec', card: 'Where a statutory declaration can be made online or by video, and how.',
    title: 'Online Stat Dec: Where a Declaration Can Be Made Online',
    description: 'Online stat dec rules: the Commonwealth digital declaration through myGov, video witnessing, Victoria, and why New Zealand still requires a meeting in person.',
    h1: 'Online stat dec: where it is allowed, and how it works',
    intro: 'An online stat dec is possible for some declarations and forbidden for others: choose the declaration to see what the law allows.',
    resume: (h) => {
      const { decl } = K(h);
      return `An online stat dec, a statutory declaration made without meeting a witness in the same room, is lawful for Australian Commonwealth declarations and for Victorian ones, and is not allowed in New Zealand. The Commonwealth offers the widest choice. Under the Statutory Declarations Act 1959 as amended, a declaration can be signed on paper before a witness, signed under the observation of a witness over a video link, or completed entirely online through myGov, the approved platform, with no witness at all: the declarant's identity is verified with at least ${decl.au.idDocs} identity documents through their digital identity. Electronic signatures are accepted. Neither the Act nor the Regulations set a fee for any of the three methods. Victoria allows a state declaration to be witnessed by audio visual link and signed electronically, but always with a witness. New Zealand's government states the opposite rule: you cannot use e-signatures or meet over a video call. For the United Kingdom, Ireland and Canada we found no official online service.`;
    },
    faqs: (h) => {
      const { decl } = K(h);
      return [
        { q: 'How do I do a stat dec online through myGov?', a: `Sign in to myGov with your digital identity and use its statutory declaration service. The Regulations require that your identity be verified using at least ${decl.au.idDocs} documents. The result is a Commonwealth statutory declaration with no witness signature, which the Act treats as validly made.` },
        { q: 'Is a digital Commonwealth stat dec accepted everywhere in Australia?', a: 'It is a valid Commonwealth statutory declaration. Whether a particular body must accept a Commonwealth declaration, rather than one made under its own state law, depends on the rules that body applies. A state court or state agency may ask for the state form. Check the request before choosing the method.' },
        { q: 'Can a witness watch me sign over a video call?', a: 'For a Commonwealth declaration, yes: the Act allows signature under the observation of a prescribed person in person or by video link. For a Victorian declaration, yes: the witness joins by audio visual link and the document carries a statement saying so. In New Zealand, no.' },
        { q: 'Does an online stat dec cost anything?', a: 'The legislation we read sets no fee for a Commonwealth declaration, online or on paper, and the myGov route involves no witness who could charge one. A witness you meet, in person or by video, may ask for payment where no fee is regulated: agree it beforehand.' },
      ];
    },
    body: (h) => {
      const { decl, readOn, unread } = K(h);
      return `<h2>Online stat dec: what each law allows</h2>
${h.table(['Declaration', 'Fully online, no witness', 'Witness by video'], [
  ['Australia, Commonwealth', 'Yes, through myGov', 'Yes'],
  ['Australia, Victoria', 'No', 'Yes, audio visual link'],
  ['Australia, other states and territories', 'Not read', 'Not read'],
  ['New Zealand', 'No', 'No'],
  ['United Kingdom', 'No official service found', 'Not confirmed'],
  ['Ireland', 'No official service found', 'Not confirmed'],
  ['Canada', 'Not read', 'Not read'],
], `Read on the Acts and official pages on ${readOn}`, ['l', 'l', 'l'])}
<h2>The Commonwealth digital declaration</h2>
<p>The change came with the Statutory Declarations Amendment Act 2023, reflected in the ${h.src('auSdAct', 'compilation of the 1959 Act')} dated ${h.date(h.P.sources.auSdAct.published)}. Section 9 covers a declaration signed under the observation of a prescribed person, in person or by video link. Section 9A covers one completed and signed using an approved online platform. The ${h.src('auSdRegs', 'Statutory Declarations Regulations 2023')} prescribe myGov as that platform and the government digital identity as the means of verification, "by whatever name called from time to time", which covers its renaming.</p>
<p>The practical effect is that an employee, a tenant or a benefit claimant can produce a valid declaration without finding a pharmacist or a justice of the peace. The Attorney-General's Department publishes the user guide (${unread('agStatdec')}); we relied on the legislation.</p>
<h2>Video witnessing</h2>
<p>If you prefer a witness, or cannot use a digital identity, the witness may watch you sign over a video link. The witness must be one of the persons listed in the Regulations: ${decl.au.who}. In Victoria the ${h.src('vicStatdecs', 'state page')} describes the same idea for state declarations, under the Oaths and Affirmations Act 2018, and adds a limit worth knowing: copies of documents cannot be certified online.</p>
<h2>Where you still have to turn up</h2>
<p>New Zealand's ${h.src('nzStatdec', 'government page')}, updated on ${h.date(h.P.sources.nzStatdec.published)}, is categorical: no e-signatures and no meeting over a video call. The declaration is signed in front of ${decl.nz.who}. In the United Kingdom the 1835 Act speaks of a declaration made before the officer, and in Ireland the 1938 Act lists who may take one; we found no government service for doing either remotely, and we did not read a rule that settles the question. Ask the body that wants the declaration.</p>
<h2>Choosing the method</h2>
<ol><li>Read the request: Commonwealth, state, or another country's law?</li><li>If Commonwealth and you have a digital identity: myGov, no witness.</li><li>If a witness is required or preferred: video link where allowed, otherwise in person.</li></ol>
<p>Who can witness, and the fee where one is regulated, are on the ${h.a('statutory-declaration', 'statutory declaration page')}. The commonest use at work is covered on the ${h.a('stat-dec-for-sick-leave', 'sick leave page')}.</p>`;
    },
  },
});
