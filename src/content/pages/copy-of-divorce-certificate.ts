import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'copy-of-divorce-certificate', group: 'certs', order: 4, mini: 'divorce', next: 'apostille',
  related: ['marriage-certificate', 'change-of-name', 'apostille', 'certify-documents'],
  sources: ['ewDivorceCopy', 'ewDivorceSearch', 'scDivorce', 'nrsOrder', 'spOrder', 'niCourtFees', 'ieCourtFees', 'onDivorce', 'bcDivorce', 'qcCopies', 'nzFamilyFees'],
  en: {
    slug: 'copy-of-divorce-certificate', nav: 'Copy of a divorce certificate', card: 'Which court or office to ask for a copy of your divorce order, and the fee.',
    title: 'Copy of Divorce Certificate: Where to Ask, What It Costs',
    description: 'How to get a copy of a divorce certificate: the court or office to ask in England, Scotland, Northern Ireland, Ireland, Canada and New Zealand, with fees.',
    h1: 'How to get a copy of your divorce certificate',
    intro: 'A copy of a divorce certificate comes from the court that ended the marriage: choose where, and see the office and the fee.',
    resume: (h) => {
      const { div } = K(h);
      return `A copy of a divorce certificate, called a final order or decree absolute in England and Wales, is issued by the court that granted the divorce and not by the register office that holds marriage records. In England and Wales the copy costs ${h.m(div.ew.copy, 'uk')} when you know the case number and the court; without them the Central Family Court searches its index for ${h.m(div.ew.searchPer10Years, 'uk')} for each period of 10 years searched. Northern Ireland charges ${h.m(div.ni.copy, 'uk')} for a certified copy of an order, or ${h.m(div.ni.online, 'uk')} when it is produced online. Scotland is the exception: divorces granted from 1984 are held by National Records of Scotland, whose order page shows ${h.m(div.sc.copy, 'uk')} for a first copy; ScotlandsPeople, where online orders are placed, shows ${h.m(K(h).cert.sc.alt.fee, 'uk')}. In Ireland a Circuit Court office charges ${h.m(div.ie.copy, 'ie')} for a copy of any document. Ontario charges ${h.m(div.on.copy, 'ca')} for a divorce certificate, British Columbia ${h.m(div.bc.copy, 'ca')} in person or ${h.m(div.bc.byMail, 'ca')} by mail, and Quebec charges by the page. This page covers copies only, never the cost of getting divorced.`;
    },
    faqs: (h) => {
      const { div } = K(h);
      return [
        { q: 'I do not know my divorce case number: what can I do?', a: `In England and Wales, ask the Central Family Court to search. It costs ${h.m(div.ew.searchPer10Years, 'uk')} for each 10-year period you ask it to cover, and the result usually arrives within 45 days of the payment. Narrowing the period to the right decade keeps the cost to one fee. If you remember the court, ask that court first: with the case number the copy costs ${h.m(div.ew.copy, 'uk')}.` },
        { q: 'Is a decree absolute the same as a final order?', a: 'Yes. Divorces applied for in England and Wales since April 2022 end with a final order; earlier ones ended with a decree absolute. Both prove that the marriage is over and both are obtained the same way, from the court.' },
        { q: 'How soon after the divorce can I get the certificate in British Columbia?', a: `Not before ${div.bc.waitDays} days after the divorce order, the date on which the divorce takes effect. After that the Supreme Court registry where the divorce was filed issues the certificate for ${h.m(div.bc.copy, 'ca')} at the counter, or ${h.m(div.bc.byMail, 'ca')} by mail, mailing included.` },
        { q: 'Can I get a copy of a divorce order from an Australian court here?', a: 'We could not read the Federal Circuit and Family Court of Australia\'s pages on the day we checked, so this site shows no fee for Australia. The court is the only source of the divorce order; its website explains how to obtain one.' },
      ];
    },
    body: (h) => {
      const { div, readOn, unread } = K(h);
      return `<h2>Copy of a divorce certificate: office and fee</h2>
${h.table(['Where the divorce was granted', 'Who issues the copy', 'Fee'], [
  ['England and Wales', 'The court that handled the case', `${h.m(div.ew.copy, 'uk')}; search ${h.m(div.ew.searchPer10Years, 'uk')} per 10 years`],
  ['Scotland, from 1984', 'National Records of Scotland', `${h.m(div.sc.copy, 'uk')}, then ${h.m(div.sc.extra, 'uk')} a copy`],
  ['Northern Ireland', 'Court of Judicature', `${h.m(div.ni.copy, 'uk')}; ${h.m(div.ni.online, 'uk')} online`],
  ['Ireland', 'Circuit Court office', h.m(div.ie.copy, 'ie')],
  ['Ontario', 'Court where the case started', h.m(div.on.copy, 'ca')],
  ['British Columbia', 'Supreme Court registry', `${h.m(div.bc.copy, 'ca')}; ${h.m(div.bc.byMail, 'ca')} by mail`],
  ['Quebec', 'Superior Court office', `${h.m(div.qc.perPage, 'ca')} a page, first 10 pages`],
  ['Australia', 'Federal Circuit and Family Court', unread('fcfcoa')],
  ['New Zealand', 'Family Court', 'no fee published for a copy'],
], `Official fees read on ${readOn}`, ['l', 'l', 'r'])}
<h2>England and Wales: with or without the case number</h2>
<p>The ${h.src('ewDivorceCopy', 'GOV.UK page')} sends you to the court that dealt with the divorce. With the case number the copy costs ${h.m(div.ew.copy, 'uk')}. Without it, the ${h.src('ewDivorceSearch', 'Central Family Court search')} costs ${h.m(div.ew.searchPer10Years, 'uk')} for each 10-year period, so a search across thirty years costs three fees. Old solicitors' letters, a previous copy of the order or the petition itself all carry the case number: finding one of them is worth the effort.</p>
<h2>Scotland, Northern Ireland and Ireland</h2>
<p>The ${h.src('scDivorce', 'Scottish courts')} say that an extract of a divorce granted from 1984 is ordered from National Records of Scotland and that a fee is payable, without naming it; the amount in the table is the one the National Records order page shows for a certificate, and the ScotlandsPeople page the courts link to shows ${h.m(K(h).cert.sc.alt.fee, 'uk')}. Divorces before 1984 are with the Court of Session. In Northern Ireland the ${h.src('niCourtFees', 'court fee schedule')} in force since ${h.date(div.ni.since)} sets the copy fees. In Ireland the fee shown is the general Circuit Court charge for a copy of any document; the schedule does not mention divorce decrees by name.</p>
<h2>Canada and New Zealand</h2>
<p>Canadian divorces are granted by provincial superior courts, and each sets its fee. Ontario issues a certificate of divorce for ${h.m(div.on.copy, 'ca')} at the court where the case was started. Quebec has no separate certificate: you ask the Superior Court office for a copy of the judgment, at ${h.m(div.qc.perPage, 'ca')} a page for the first 10 pages and ${h.m(div.qc.perPageAfter10, 'ca')} a page after that. Alberta's fee was not on an official page we could read. New Zealand's Family Court lists ${h.m(div.nz.application, 'nz')} to apply for a dissolution and states that all other Family Court applications have no fee, but gives no price for a copy of the order.</p>
<h2>What the copy is used for</h2>
<p>To remarry, to revert to a former name, to update a passport or a pension. For a new marriage abroad the copy usually needs an ${h.a('apostille', 'apostille')}. To go back to a previous surname, many offices accept the divorce order with the ${h.a('marriage-certificate', 'marriage certificate')}; where they do not, see the ${h.a('change-of-name', 'change of name fees')}.</p>`;
    },
  },
});
