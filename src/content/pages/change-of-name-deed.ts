import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'change-of-name-deed', group: 'name', order: 2, mini: 'deed', next: 'change-of-name',
  related: ['change-of-name', 'statutory-declaration-form', 'change-name-on-driving-licence', 'name-change-certificate'],
  sources: ['deedUnenrolled', 'deedEnrol', 'nrsName', 'groniName', 'niCourtFees', 'ieDeedAdult', 'ieDeedMinor'],
  en: {
    slug: 'change-of-name-deed', nav: 'Change of name deed', card: 'Unenrolled or enrolled deed poll in the UK and Ireland: which one, at what cost.',
    title: 'Change of Name Deed: Enrolled or Unenrolled Deed Poll',
    description: 'Change of name deed in the UK and Ireland: when an unenrolled deed poll is enough, what enrolling it at court costs, the forms, the witnesses and the wait.',
    h1: 'Change of name deed: which deed poll you need',
    intro: 'A change of name deed, or deed poll, can be made at home or enrolled at a court: answer two questions to see your route and its cost.',
    resume: (h) => {
      const { nm } = K(h);
      return `A change of name deed, better known as a deed poll, is a signed statement that you give up your old name and will use the new one for all purposes. In England and Wales it exists in two forms. The unenrolled deed poll is one you make yourself, or have made by an agency or a solicitor, and sign before two witnesses aged 18 or over; anyone aged 16 or over can make one, and no fee is paid to any public office. The enrolled deed poll is the same document lodged at the Royal Courts of Justice, which puts the change on public record: it costs ${h.mj(nm.ew.adult, 'ew')} and can take several months. Ireland has only the enrolled kind: the deed poll is filed at the Central Office of the High Court with ${h.mj(nm.ie.adult, 'ie')} of stamp duty, ${h.mj(nm.ie.child, 'ie')} for a child, and takes 8 to 10 weeks. Scotland and Northern Ireland work differently: the change is recorded by the registrar, for ${h.mj(nm.sc.adult, 'sc')} and ${h.mj(nm.ni.adult, 'ni')}.`;
    },
    faqs: (h) => {
      const { nm } = K(h);
      return [
        { q: 'Is an unenrolled deed poll legal proof of my new name?', a: 'Yes. GOV.UK presents the unenrolled deed poll as one of the two ways to change a name by deed poll. Some organisations may ask for an enrolled one, so check with the body you are dealing with before you choose.' },
        { q: 'Can I write my own deed poll?', a: 'Yes, if you are 16 or over. GOV.UK gives the wording to use. You sign it in front of two witnesses aged 18 or over, who sign too. A specialist agency or a solicitor can prepare it for you and may charge a fee.' },
        { q: 'What do I send to enrol a deed poll?', a: `The deed poll on form LOC020, a statutory declaration on form LOC021, the list of documents on form LOC027, and the fee of ${h.mj(nm.ew.adult, 'ew')}, to the Royal Courts of Justice. Enrolment puts the new name on public record, and the court says it can take several months.` },
        { q: 'How do I change a child\'s name by deed poll in Ireland?', a: `Through the High Court's Central Office, with the deed poll and a supplemental affidavit. The stamp duty is ${h.mj(nm.ie.adult, 'ie')} on the deed poll and ${h.mj(nm.ie.childAffidavit, 'ie')} on the affidavit. The Courts Service publishes separate guides for children aged 14 to 17 and for those of 13 or under.` },
      ];
    },
    body: (h) => {
      const { nm, readOn } = K(h);
      return `<h2>Change of name deed: the routes side by side</h2>
${h.table(['Where you live', 'Route', 'Official fee', 'Time'], [
  ['England and Wales', 'Deed poll you make yourself', 'none', 'The day you sign'],
  ['England and Wales', 'Deed poll enrolled at the Royal Courts of Justice', h.mj(nm.ew.adult, 'ew'), 'Several months'],
  ['Scotland', 'Change recorded by National Records of Scotland', h.mj(nm.sc.adult, 'sc'), 'Not stated'],
  ['Northern Ireland', 'Change recorded by GRONI', h.mj(nm.ni.adult, 'ni'), 'Not stated'],
  ['Ireland, adult', 'Deed poll enrolled at the High Court', h.mj(nm.ie.adult, 'ie'), '8 to 10 weeks'],
  ['Ireland, child', 'Deed poll and supplemental affidavit', h.mj(nm.ie.child, 'ie'), '8 to 10 weeks'],
], `Official fees read on ${readOn}`, ['l', 'l', 'r', 'l'])}
<h2>England and Wales: start with the body that needs convincing</h2>
<p>The ${h.src('deedUnenrolled', 'GOV.UK guidance')} is short: an unenrolled deed poll changes your name, and you should check that the organisations you deal with accept it. Many offices work from the document that proves the change, enrolled or not. Ask before paying ${h.mj(nm.ew.adult, 'ew')} to enrol.</p>
<p>${h.src('deedEnrol', 'Enrolment')} suits someone who wants an official record that can be found later. The price is the same for everyone, and the court warns that it can take several months. The statutory declaration that goes with the application, form LOC021, is made before a person authorised to take it: the ${h.a('statutory-declaration', 'witness fee page')} gives that small regulated charge.</p>
<h2>Scotland and Northern Ireland: a record, not a deed</h2>
<p>People whose birth or adoption is registered in Scotland ask National Records of Scotland to record the change: ${h.mj(nm.sc.adult, 'sc')}, and ${h.mj(nm.sc.extraPerson, 'sc')} for each additional family member. In Northern Ireland the General Register Office records it for ${h.mj(nm.ni.adult, 'ni')}, with ${h.mj(nm.ni.extraPerson, 'ni')} for each further family member applying at the same time and ${h.mj(nm.ni.cert, 'ni')} for a certificate. The Northern Ireland court fee schedule also lists an application for a deed poll at ${h.mj(nm.ni.courtDeedPoll, 'ni')}; we read the fee, not a page describing that procedure.</p>
<h2>Ireland: one route through the High Court</h2>
<p>An adult signs the deed poll before a witness and files it at the Central Office of the High Court in Dublin with the ${h.mj(nm.ie.adult, 'ie')} stamp duty. The ${h.src('ieDeedAdult', 'Courts Service guide')} says processing usually takes 8 to 10 weeks. For a minor, a supplemental affidavit stamped at ${h.mj(nm.ie.childAffidavit, 'ie')} is added.</p>
<h2>What comes next</h2>
<p>A deed poll changes nothing by itself in other records. Send it, or a certified copy, to each office: the ${h.a('change-name-on-driving-licence', 'driving licence')} first, since it is free in Great Britain and serves as photo identification in the new name. For the registry fees of Canada, Australia and New Zealand, where deeds are not used, see ${h.a('change-of-name', 'change of name fees')}.</p>`;
    },
  },
});
