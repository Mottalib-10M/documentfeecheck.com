import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'change-name-on-land-registry', group: 'name', order: 5, mini: 'land', next: 'change-name-on-driving-licence',
  related: ['change-name-on-driving-licence', 'change-of-name', 'marriage-certificate', 'certify-documents'],
  sources: ['hmlrName'],
  en: {
    slug: 'change-name-on-land-registry', nav: 'Name on the land registry', card: 'Form AP1, what to send and the fee to update your name at HM Land Registry.',
    title: 'Change Name on Land Registry: Form AP1 and the Fee',
    description: 'Change your name on the Land Registry title after marriage or deed poll: form AP1 panels to fill in, the document to send, no fee, and the register copy.',
    h1: 'Change your name on the Land Registry: form and fee',
    intro: 'To change your name on the Land Registry title of your home you send one form and one document: see what applies to you.',
    resume: (h) => {
      const { land } = K(h);
      return `Changing your name on the Land Registry record of a property in England or Wales costs nothing. HM Land Registry's guidance, updated on ${h.date(land.ew.pageDate)}, says in terms that you do not have to pay anything to change your name, and that you write 0 under fees paid on the form. The form is the AP1, the general application to change the register; for a change of name you fill in panels 1 to 7 and panel 15 only. With it you send ${land.ew.evidence}: after a marriage or a civil partnership, an official copy of the certificate. Without that document the registry will not update the register. The only possible cost is optional: a copy of the title register showing the new name is ${h.m(land.ew.registerCopy, 'uk')}. The application goes by post to the HM Land Registry Citizen Centre. Scotland and Northern Ireland have their own land registers, run by Registers of Scotland and by Land & Property Services; we could not read their pages, so this site gives no fee for them.`;
    },
    faqs: (h) => {
      const { land, cert } = K(h);
      return [
        { q: 'Do I have to change my name at the Land Registry after marriage?', a: 'The guidance we read explains how to do it and does not set a deadline. Keeping the register in your current name avoids questions when you sell or remortgage, because the name on the title will then match your identity documents. As the change is free, the only effort is the form.' },
        { q: 'Which parts of form AP1 do I fill in for a change of name?', a: `Panels 1 to 7 and panel 15, according to HM Land Registry's guidance. In the fees panel you write 0, because there is no fee for a change of name. The title number asked for in the first panels is on any copy of your title register; a new copy costs ${h.m(land.ew.registerCopy, 'uk')}.` },
        { q: 'Does the Land Registry accept a deed poll?', a: 'The guidance we read is written for marriage and civil partnership and does not mention deed polls. It asks for an official copy of the document you used to change your name, and the same AP1 form is used for other changes to the register. For a deed poll, contact HM Land Registry before posting: it may ask for further evidence.' },
        { q: 'Will the Land Registry send back my marriage certificate?', a: `The guidance asks for an official copy of the document, so send a certificate you can spare. A second official marriage certificate from the General Register Office costs ${h.mj(cert.ew.all.fee, 'ew')} and avoids sending your only one. Keep a photocopy of everything you post, with the date.` },
      ];
    },
    body: (h) => {
      const { land, cert, readOn, unread } = K(h);
      return `<h2>Change your name on the Land Registry: England and Wales</h2>
${h.table(['Item', 'What HM Land Registry asks', 'Cost'], [
  ['Application', `Form ${land.ew.form}`, 'no fee'],
  ['Evidence', land.ew.evidence.charAt(0).toUpperCase() + land.ew.evidence.slice(1), `${h.mj(cert.ew.all.fee, 'ew')} for a second marriage certificate, if needed`],
  ['Copy of the updated title register', 'Optional', h.m(land.ew.registerCopy, 'uk')],
], `Read on the HM Land Registry guidance of ${h.date(land.ew.pageDate)}, on ${readOn}`, ['l', 'l', 'r'])}
<p>The ${h.src('hmlrName', 'guidance')} is one of the plainest official pages on this site: download form AP1, complete the panels that identify the property and yourself, put 0 in the fee box, attach the proof, and post it. There is nothing to pay to the registry.</p>
<h2>Filling in the form</h2>
<ol><li><strong>Panels 1 to 7.</strong> They identify the local authority, the title number, the property and the application, here a change of name, and who is applying.</li><li><strong>Fees.</strong> Write 0 under fees paid.</li><li><strong>Panel 15.</strong> Sign and date.</li><li><strong>Enclose the proof.</strong> An official copy of the document that changed your name.</li></ol>
<p>If two owners both change name, each change needs its proof. If you own several properties, each has its own title number.</p>
<h2>Deed poll, divorce and other changes</h2>
<p>The page we read covers marriage and civil partnership. It does not describe what to send after a deed poll, a divorce or a change of gender. The tool therefore shows the same form and the same absence of fee for a deed poll, with a warning: confirm the evidence with HM Land Registry first. If you need the deed poll itself, see the ${h.a('change-of-name-deed', 'deed poll routes')}.</p>
<h2>Scotland and Northern Ireland</h2>
<p>Land in Scotland is registered by Registers of Scotland (${unread('rosName')}), and land in Northern Ireland by Land & Property Services (${unread('lpsName')}). Registers of Scotland refused automated reading on ${readOn}; the Northern Ireland page we could read says nothing about a change of name or its fee. We show no fee and no form number for them rather than repeat one we have not checked.</p>
<h2>While you are updating records</h2>
<p>The land register is usually the last record people think of. The ${h.a('change-name-on-driving-licence', 'driving licence')} is free to update too, and the certificate you will be asked for everywhere is priced on the ${h.a('marriage-certificate', 'marriage certificate page')}.</p>`;
    },
  },
});
