import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'stat-dec-for-sick-leave', group: 'decl', order: 4, mini: 'sickleave', next: 'online-stat-dec',
  related: ['online-stat-dec', 'statutory-declaration', 'statutory-declaration-form', 'certify-documents'],
  sources: ['fwAct', 'auSdAct', 'auSdRegs'],
  en: {
    slug: 'stat-dec-for-sick-leave', nav: 'Stat dec for sick leave', card: 'Whether a statutory declaration is enough evidence for sick leave in Australia.',
    title: 'Stat Dec for Sick Leave: Is It Enough for Your Employer',
    description: 'Stat dec for sick leave in Australia: what section 107 of the Fair Work Act requires, when an award asks for a medical certificate, and the cost: none set.',
    h1: 'Stat dec for sick leave: when it is enough',
    intro: 'A stat dec for sick leave can be valid evidence under Australian law: answer three questions to see where you stand.',
    resume: (h) => {
      const { decl } = K(h);
      return `In Australia a statutory declaration can serve as evidence for paid personal leave, the legal name of sick leave, because the Fair Work Act 2009 does not name the documents an employer may demand. Section 107 says that an employee who has given notice of the leave must, if the employer requires it, give evidence that would satisfy a reasonable person that the leave was taken for a permitted reason, such as being unfit for work because of illness or injury. That is the whole test. It does not mention medical certificates, and it sets no minimum number of days: an employer may ask for evidence of a single day. The same section adds that a modern award or an enterprise agreement may include terms about the kind of evidence required, and those terms then apply to you. The declaration itself has no set price. A Commonwealth statutory declaration can be made through myGov with no witness, after an identity check on at least ${decl.au.idDocs} documents, or before any person on the list of authorised witnesses, which includes pharmacists, nurses and police officers.`;
    },
    faqs: () => [
      { q: 'Can my employer refuse a statutory declaration for sick leave?', a: 'An employer can require evidence that would satisfy a reasonable person. If your award or enterprise agreement specifies a medical certificate, the employer can insist on one. If it does not, the question is the one the Act asks: would a reasonable person be satisfied by your declaration that you were unfit for work? Nothing in section 107 rules a declaration out.' },
      { q: 'Can my employer ask for evidence for one day off sick?', a: 'Yes. Section 107 of the Fair Work Act sets no minimum period, so an employer may require evidence for any absence on paid personal leave, including a single day. An award or an enterprise agreement can contain its own terms on evidence, which then apply.' },
      { q: 'What should a stat dec for sick leave say?', a: 'Who you are, the dates and hours you were absent, that you were unfit for work because of a personal illness or injury (or caring for a member of your immediate family or household who was), and that you gave notice to your employer. Making a false declaration is an offence.' },
      { q: 'Is this the rule outside Australia?', a: 'No. This page covers the Australian national workplace system only. The United Kingdom, Ireland, Canada and New Zealand each have their own rules on proof of sickness; none was read for this site, so nothing here should be applied to them.' },
    ],
    body: (h) => {
      const { decl, readOn, unread } = K(h);
      return `<h2>Stat dec for sick leave: what section 107 says</h2>
${h.table(['Your situation', 'What the Act requires', 'Is a stat dec enough?'], [
  ['Employer has not asked', 'Notice of the leave only', 'No evidence needed'],
  ['Employer asks; award or agreement silent', 'Evidence that would satisfy a reasonable person', 'It can be'],
  ['Award or agreement accepts a stat dec', 'What the award or agreement says', 'Yes'],
  ['Award or agreement requires a medical certificate', 'What the award or agreement says', 'Probably not'],
], `Fair Work Act 2009, section 107, compilation of ${h.date(h.P.sickLeave.compilation)}, read on ${readOn}`, ['l', 'l', 'l'])}
<p>The ${h.src('fwAct', 'text of the Act')} has two parts that matter here. First, notice: the employee tells the employer of the leave as soon as practicable, which may be after it has started, and says how long it is expected to last. Second, evidence: only if the employer requires it. The standard is objective. It is not what this employer would like, but what would satisfy a reasonable person.</p>
<h2>What an award or agreement can change</h2>
<p>Subsection 107(5) allows a modern award or an enterprise agreement to include terms relating to the kind of evidence an employee must provide. This is why two people in different industries can get different answers. Before relying on a declaration, find the personal leave clause in your award or agreement. If it says "medical certificate or statutory declaration", either will do. If it says "medical certificate" only, the declaration may not be enough for that employer.</p>
<p>We could not read the Fair Work Ombudsman's guidance page on the day we checked (${unread('fairwork')}), so this page states only what the Act says, not the regulator's commentary.</p>
<h2>Making the declaration: the cost is your time</h2>
<p>Use a Commonwealth statutory declaration. The fastest route is digital: myGov, with a digital identity, no witness, and an identity check on at least ${decl.au.idDocs} documents. The alternative is paper or video, before a prescribed person: ${decl.au.who}. Neither the Statutory Declarations Act 1959 nor its Regulations sets a fee for the witness.</p>
<h2>Limits to keep in mind</h2>
<ul><li>The declaration proves what you declare, not a medical opinion. For a long absence an employer acting reasonably may want more.</li><li>The rule is for paid personal or carer's leave under the National Employment Standards. Casual employees have no paid personal leave.</li><li>A false declaration is a criminal offence under the Statutory Declarations Act.</li></ul>
<p>The steps for the digital route are on the ${h.a('online-stat-dec', 'online declaration page')}, the witness list on the ${h.a('statutory-declaration', 'statutory declaration page')}, and the form question on the ${h.a('statutory-declaration-form', 'form page')}.</p>`;
    },
  },
});
