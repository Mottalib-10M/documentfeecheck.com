import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'change-name-on-driving-licence', group: 'name', order: 4, mini: 'licence', next: 'change-name-on-land-registry',
  related: ['change-of-name', 'change-name-on-land-registry', 'marriage-certificate', 'change-of-name-deed'],
  sources: ['dvla', 'dvaCost', 'nzLicence', 'nswLicence', 'qldLicence', 'abDriving'],
  en: {
    slug: 'change-name-on-driving-licence', nav: 'Name on a driving licence', card: 'Fee and steps to put your new name on your driving licence.',
    title: 'Change Name on Driving Licence: Fee, Form and Documents',
    description: 'Change the name on a driving licence: free at the DVLA and the DVA, the fees read in New Zealand, New South Wales, Queensland and Alberta, and what to send.',
    h1: 'Change the name on your driving licence: fee and steps',
    intro: 'To change the name on a driving licence you deal with the agency that issued it: choose it to see the fee and what to send.',
    resume: (h) => {
      const { lic } = K(h);
      return `Changing the name on a driving licence is free in the United Kingdom as long as you return the old licence. The Driver and Vehicle Licensing Agency (DVLA), for licences issued in England, Scotland and Wales, charges nothing to change a name; it charges ${h.m(lic.gb.newPhoto, 'uk')} only if you want a new photo at the same time, and ${h.m(lic.gb.lost, 'uk')} if the old licence is lost. You can still drive while you wait for the new one. In Northern Ireland the Driver & Vehicle Agency (DVA) also charges nothing when you surrender both parts of the licence, but the change cannot be made online: form DL1 goes by post, the agency aims to process it within 10 working days, and it advises allowing six weeks. New Zealand charges ${h.m(lic.nz.fee, 'nz')} for a replacement photo licence in the new name. New South Wales asks you to visit a Service NSW Centre within 14 days of the change and shows no fee on its page; Queensland charges a replacement fee only if you cannot hand in your licence. Expect to show the document that proves the change.`;
    },
    faqs: (h) => {
      const { lic } = K(h);
      return [
        { q: 'Is it free to change my name on my driving licence after marriage?', a: `At the DVLA and the DVA, yes. GOV.UK states that it does not cost anything to change your name or gender on your driving licence. You pay only for a new photo, ${h.m(lic.gb.newPhoto, 'uk')}, or for a lost licence, ${h.m(lic.gb.lost, 'uk')}. New Zealand charges ${h.m(lic.nz.fee, 'nz')} because it prints a replacement photo licence.` },
        { q: 'Can I drive while my licence is being updated?', a: 'In Great Britain, yes: GOV.UK says you can still drive while you wait for your new licence. Keep a note of your driver number and the date you posted the application. The other agencies on this page do not address the point on the pages we read.' },
        { q: 'Can I change my name on my Northern Ireland licence online?', a: 'No. nidirect states that you cannot tell the DVA about a change of name online. You fill in form DL1 and post it with both parts of your licence and your proof of the new name. The DVA aims to process a complete application within 10 working days and says to allow at least six weeks for the licence to arrive.' },
        { q: 'What does it cost in Ireland, Victoria, Ontario or British Columbia?', a: 'We show no figure for them. The pages of the Irish NDLS, VicRoads and ICBC could not be read on the day we checked, and we did not find the Ontario or Quebec fee on an official page. Copying an amount from another website would risk giving you an old fee, so the tool links to the agency instead.' },
      ];
    },
    body: (h) => {
      const { lic, readOn, unread } = K(h);
      return `<h2>Change the name on a driving licence: fee by agency</h2>
${h.table(['Agency', 'Fee to change the name', 'How'], [
  ['DVLA (England, Scotland, Wales)', 'no fee', `New photo ${h.m(lic.gb.newPhoto, 'uk')}; lost licence ${h.m(lic.gb.lost, 'uk')}`],
  ['DVA (Northern Ireland)', 'no fee', 'Form DL1 by post, with both parts of the licence'],
  ['NDLS (Ireland)', unread('ndls'), '–'],
  ['NZ Transport Agency', h.m(lic.nz.fee, 'nz'), 'Replacement photo licence'],
  ['Service NSW', 'no amount on the page', 'In person within 14 days'],
  ['Queensland TMR', 'no amount on the page', 'In person; replacement fee only if you cannot hand in the licence'],
  ['Alberta registry agent', 'no amount on the page', 'A fee applies; none extra with an early renewal'],
], `Read on the agencies' pages on ${readOn}`, ['l', 'r', 'l'])}
<h2>Great Britain: the DVLA</h2>
<p>The ${h.src('dvla', 'GOV.UK service')} is free. You send an original document that proves the new name, such as a marriage certificate or a deed poll. Updating the photo in the same application costs ${h.m(lic.gb.newPhoto, 'uk')}. If the old licence is lost you are applying for a replacement in the new name, at ${h.m(lic.gb.lost, 'uk')}. GOV.UK gives no processing time, but confirms that you may drive in the meantime.</p>
<h2>Northern Ireland: the DVA</h2>
<p>The ${h.src('dvaCost', 'nidirect fee table')} lists a change of name or address as free, on condition that you surrender both parts of your existing licence. The application is on paper only, on form DL1. Allow for the post in both directions on top of the ten working days of processing.</p>
<h2>New Zealand and Australia</h2>
<p>New Zealand's ${h.src('nzLicence', 'government page')} gives ${h.m(lic.nz.fee, 'nz')} for a replacement photo driver licence. That page was last updated on ${h.date(lic.nz.pageDate)}, so confirm the amount with the agency when you apply. In New South Wales the change is made at a Service NSW Centre, on a change of records form, or on a replacement application if you want a new card; the page shows no price for either. Queensland requires a visit in person and charges nothing when you hand in the old licence.</p>
<h2>Canada</h2>
<p>Licences are provincial. Alberta says that a change of name has an associated fee, set out in the registry agents' product catalogue, and that an early renewal requested at the same time costs only the renewal fee. We could not read the ICBC fee table for British Columbia, which loads only in a browser, and we did not find the Ontario or Quebec amounts on a page we could read.</p>
<h2>The order that saves trips</h2>
<p>Get the proof first: the ${h.a('marriage-certificate', 'marriage certificate')}, the ${h.a('change-of-name-deed', 'deed poll')} or the registry's ${h.a('change-of-name', 'change of name')} confirmation. Then the licence, because a photo card in the new name makes the bank and the passport easier. Home owners finish with the ${h.a('change-name-on-land-registry', 'land register')}.</p>`;
    },
  },
});
