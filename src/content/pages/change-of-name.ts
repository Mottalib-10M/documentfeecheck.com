import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'change-of-name', group: 'name', order: 1, mini: 'name', next: 'change-name-on-driving-licence',
  related: ['change-of-name-deed', 'name-change-certificate', 'change-name-on-driving-licence', 'change-name-on-land-registry'],
  sources: ['deedEnrol', 'deedUnenrolled', 'nrsName', 'groniName', 'ieDeedAdult', 'onName', 'qcFees', 'bcName', 'abName', 'mbFees', 'nsFees', 'peFees', 'nlFees', 'ntcaName', 'nswFees', 'vicFees', 'qldName', 'waName', 'saName', 'nzName', 'nzChildName'],
  en: {
    slug: 'change-of-name', nav: 'Change of name fees', card: 'Official fee for a legal change of name, with or without children, by place.',
    title: 'Change of Name 2026: Official Fees in Five Countries',
    description: 'Change of name fees in 2026: deed poll in the UK and Ireland, registry fees in each Canadian province and Australian state read, and in New Zealand, sourced.',
    h1: 'Change of name: the official fee where you register it',
    intro: 'A legal change of name is registered where you were born or where you live, depending on the country: choose it to see the fee.',
    resume: (h) => {
      const { nm, M } = K(h);
      return `A legal change of name costs nothing in some places and more than three hundred dollars in others, because each state or province sets its own fee. In England and Wales an adult can change name with a deed poll written at home, for which no public fee exists; enrolling it at the Royal Courts of Justice is optional and costs ${h.mj(nm.ew.adult, 'ew')}. Scotland records a change for ${h.mj(nm.sc.adult, 'sc')} and Northern Ireland for ${h.mj(nm.ni.adult, 'ni')}. Ireland charges ${h.mj(nm.ie.adult, 'ie')} in stamp duty on a deed poll enrolled at the High Court. In Canada the fee is ${h.mj(nm.on.adult, 'on')} in Ontario and British Columbia, ${h.mj(nm.qc.adult, 'qc')} in Quebec and ${h.mj(nm.ab.adult, 'ab')} in Alberta before the registry agent's charge. In Australia it runs from ${h.mj(nm.vic.adult, 'vic')} in Victoria, certificate included, to ${h.mj(nm.sa.adult, 'sa')} in South Australia; New South Wales charges ${h.mj(nm.nsw.adult, 'nsw')} and ${h.mj(nm.nsw.cert, 'nsw')} more for the certificate, ${h.mj(M.nameCost('nsw', { wantCert: true }).total, 'nsw')} in all. New Zealand charges ${h.mj(nm.nz.adult, 'nz')}, without a certificate.`;
    },
    faqs: (h) => {
      const { nm, M } = K(h);
      return [
        { q: 'Do I need to register a change of name after getting married?', a: 'Usually not. Taking a spouse\'s surname is done by showing the marriage certificate to each office, and no registry fee applies. A registered change of name is for the other cases: a new first name, a surname that is neither spouse\'s, or a change outside marriage.' },
        { q: 'How much does it cost to change a child\'s name?', a: `It depends on whether the child applies with a parent. In Ontario a child's application costs ${h.mj(nm.on.child, 'on')}, or ${h.mj(nm.on.childWith, 'on')} when submitted with a parent's. Quebec charges ${h.mj(nm.qc.childWith, 'qc')} for a child included with a parent. Western Australia charges nothing for each child on a family application. New Zealand charges ${h.mj(nm.nz.childUnder2, 'nz')} before the child's second birthday and ${h.mj(nm.nz.child, 'nz')} after.` },
        { q: 'Is the certificate included in the change of name fee?', a: `In Victoria, Queensland, South Australia, Ontario, Quebec and British Columbia, yes. In New South Wales, Western Australia and New Zealand it is a separate purchase: ${h.mj(nm.nsw.cert, 'nsw')}, ${h.mj(nm.wa.cert, 'wa')} and ${h.mj(nm.nz.cert, 'nz')}. A family of two adults in Western Australia therefore pays ${h.mj(2 * M.nameCost('wa', { wantCert: true }).total, 'wa')} with a certificate each.` },
        { q: 'How long does a legal change of name take?', a: `From days to months. Queensland states up to 10 business days and Victoria up to 42 days. New Zealand states 22 working days. Ontario says 6 to 8 weeks as a rule but up to 24 weeks at present, and British Columbia about 24 weeks. Quebec counts 90 business days from the publication of the notice. Enrolling a deed poll in England takes several months.` },
      ];
    },
    body: (h) => {
      const { nm, nameTable, readOn } = K(h);
      return `<h2>Change of name in the United Kingdom and Ireland</h2>
${nameTable(['uk', 'ie'], 'Recorded or enrolled change of name')}
<p>The United Kingdom has no single register of names. In England and Wales the change is made by the deed poll itself; the ${h.mj(nm.ew.adult, 'ew')} in the table is the court fee for enrolling it, an optional step. Scotland and Northern Ireland record the change against the birth entry, for people whose birth is registered there. Northern Ireland adds ${h.mj(nm.ni.cert, 'ni')} for a certificate showing the change, and its court schedule lists a separate deed poll application at ${h.mj(nm.ni.courtDeedPoll, 'ni')}. Ireland uses a deed poll enrolled at the Central Office of the High Court; a child's costs ${h.mj(nm.ie.child, 'ie')} because a supplemental affidavit is stamped too. The ${h.a('change-of-name-deed', 'deed poll page')} helps choose between the routes.</p>
<h2>Change of name in Canada</h2>
${nameTable(['ca'], 'Legal change of name, province or territory of residence')}
<p>In Canada you apply to the vital statistics office of your province or territory. Manitoba's fee includes the notice in the provincial gazette. Newfoundland and Labrador's ${h.mj(nm.nl.adult, 'nl')} is made of the change itself and ${h.mj(nm.nl.includesBirthCert, 'nl')} for a new birth certificate, for people born there. Alberta's ${h.mj(nm.ab.adult, 'ab')} is the government fee inside the price charged by a registry agent, which covers every name changed on one form. New Brunswick, Yukon and Nunavut are shown without a figure: their pages could not be read on ${readOn}. Saskatchewan's page gives no fee and says to call the office.</p>
<h2>Change of name in Australia and New Zealand</h2>
${nameTable(['au', 'nz'], 'Registered change of name')}
<p>Each Australian registry sets its own fee. The gap between states is wide, and it is wider than it looks when the certificate is extra. New South Wales charges ${h.mj(nm.nsw.child, 'nsw')} for a child aged 13 or under and ${h.mj(nm.nsw.childOlder, 'nsw')} from 14 to 17. South Australia's ${h.mj(nm.sa.adult, 'sa')} drops to ${h.mj(nm.sa.courtOrder, 'sa')} when the change follows a court order. Tasmania, the Australian Capital Territory and the Northern Territory appear without a figure because their fee pages were blocked on ${readOn}.</p>
<p>New Zealand charges ${h.mj(nm.nz.adult, 'nz')} and sends a confirmation by email. Proof on paper is a new birth certificate at ${h.mj(nm.nz.cert, 'nz')}, and updating a marriage record to the new name costs ${h.mj(nm.nz.marriageRecord, 'nz')}.</p>
<h2>After the registration</h2>
<p>The fee above is the start. Every record that carries your name then has to be updated, mostly for free: the ${h.a('change-name-on-driving-licence', 'driving licence')}, the passport, the bank, and for owners the ${h.a('change-name-on-land-registry', 'land register')}. If you lose the proof later, the ${h.a('name-change-certificate', 'price of a replacement certificate')} is listed place by place.</p>`;
    },
  },
});
