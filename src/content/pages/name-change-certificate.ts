import { defineGuide } from '../../lib/guide-types';
import { K } from '../k';
export default defineGuide({
  id: 'name-change-certificate', group: 'name', order: 3, mini: 'namecert', next: 'change-of-name',
  related: ['change-of-name', 'change-of-name-deed', 'replacement-birth-certificate', 'certify-documents'],
  sources: ['bcNameCert', 'abNameCert', 'qcFees', 'nsFees', 'peFees', 'ntcaName', 'onName', 'nswFees', 'vicFees', 'qldName', 'waName', 'saName', 'nzName', 'groniName'],
  en: {
    slug: 'name-change-certificate', nav: 'Name change certificate', card: 'Price of a new or replacement change of name certificate, by registry.',
    title: 'Name Change Certificate: Price of a Copy or Replacement',
    description: 'Name change certificate: what a copy or a replacement costs at each registry in Canada, Australia, New Zealand and Northern Ireland, and where it is included.',
    h1: 'Name change certificate: how to get one, and the price',
    intro: 'A name change certificate is issued by the registry that recorded the change: choose it to see the price of a copy.',
    resume: (h) => {
      const { nm } = K(h);
      return `A name change certificate is the paper a registry issues to prove that a change of name was registered. Whether you already have one depends on where the change was made. Victoria, Queensland, South Australia, Ontario, Quebec, British Columbia, Nova Scotia, Prince Edward Island and the Northwest Territories include one certificate in the registration fee. New South Wales, Western Australia and New Zealand do not: the certificate is ordered and paid for separately. A further copy or a replacement costs ${h.mj(nm.qc.cert, 'qc')} in Quebec, ${h.mj(nm.ns.cert, 'ns')} in Nova Scotia, ${h.mj(nm.ab.cert, 'ab')} in Alberta before the agent's fee, ${h.mj(nm.bc.cert, 'bc')} in British Columbia, ${h.mj(nm.nt.cert, 'nt')} in the Northwest Territories and ${h.mj(nm.pe.cert, 'pe')} in Prince Edward Island. In Australia it costs ${h.mj(nm.qld.cert, 'qld')} in Queensland, ${h.mj(nm.vic.cert, 'vic')} in Victoria, ${h.mj(nm.wa.cert, 'wa')} in Western Australia and ${h.mj(nm.nsw.cert, 'nsw')} in New South Wales. England, Wales and Ireland issue no such certificate: there, the deed poll is the proof.`;
    },
    faqs: (h) => {
      const { nm } = K(h);
      return [
        { q: 'I lost my change of name certificate: how do I replace it?', a: `Order a new one from the registry that registered the change, not from the place you live now. British Columbia prints one within 5 business days for ${h.mj(nm.bc.cert, 'bc')}, or the next business day by courier for ${h.mj(nm.bc.certUrgent, 'bc')}. Alberta charges a ${h.mj(nm.ab.cert, 'ab')} government fee through a registry agent. Western Australia charges ${h.mj(nm.wa.cert, 'wa')}.` },
        { q: 'Is a change of name certificate the same as a deed poll?', a: 'No. A deed poll is a document you sign yourself, used in England, Wales and Ireland. A change of name certificate is issued by a government registry after it has registered the change, as in Canada, Australia and New Zealand. Each proves the new name in the country that uses it.' },
        { q: 'Does my birth certificate show my new name after a change?', a: `It depends on the registry. New Zealand prints a new birth certificate showing the new name, at ${h.mj(nm.nz.cert, 'nz')}, and issues a name change certificate to people born abroad. South Australia's fee includes either a new birth certificate or a change of name certificate. Newfoundland and Labrador's fee includes a new birth certificate for people born there.` },
        { q: 'Do I get a certificate automatically in New South Wales?', a: `No. The ${h.mj(nm.nsw.adult, 'nsw')} fee covers the registration only. A certificate ordered at the time of registration costs ${h.mj(nm.nsw.cert, 'nsw')} more. Decide at registration whether you need the paper: it costs the same then as a replacement ordered later on the standard service.` },
      ];
    },
    body: (h) => {
      const { nm, readOn, unread, M } = K(h);
      const rows = (js: any[]) => js.map((j) => { const e = M.nameEntry(j); if (!e) return [M.jurName(j), unread(nm[j].unread), '–']; return [M.jurName(j), e.certIncluded ? 'yes, one certificate' : e.certIncluded === false ? 'no' : 'not stated', e.cert != null ? h.mj(e.cert, j) : 'not published']; });
      return `<h2>Name change certificate in Canada</h2>
${h.table(['Province or territory', 'Included at registration', 'Further copy or replacement'], rows(M.jursOf('ca')), `Official fees read on ${readOn}`, ['l', 'l', 'r'])}
<p>Ontario issues a change of name certificate with its decision and shows no separate price on the page we read. Manitoba and Newfoundland and Labrador publish no price for a further certificate either. Where the table says "not published", ask the office before ordering through anyone else.</p>
<h2>Name change certificate in Australia and New Zealand</h2>
${h.table(['State or country', 'Included at registration', 'Further copy or replacement'], rows([...M.jursOf('au'), 'nz']), `Official fees read on ${readOn}`, ['l', 'l', 'r'])}
<p>Victoria prices every legal certificate the same, ${h.mj(nm.vic.cert, 'vic')}, whether birth, marriage, death or change of name. Western Australia states that a separate fee is payable for all change of name certificates, apart from the registration fee. South Australia includes a certificate and publishes no price for another on the page read. In New Zealand the ${h.mj(nm.nz.cert, 'nz')} shown is the price of a new birth certificate in the new name.</p>
<h2>United Kingdom and Ireland</h2>
<p>Northern Ireland sells a certificate showing the recorded change for ${h.mj(nm.ni.cert, 'ni')}. Scotland records the change for people born or adopted there; the page we read gives the fee to record it and does not price a separate certificate. In England and Wales and in Ireland no registry certificate exists. Keep the original deed poll safe and use certified copies: the ${h.a('certify-documents', 'certified copies page')} says who can make them.</p>
<h2>How to order</h2>
<ol><li>Find the registry that registered the change. It is the one that issued your first certificate or confirmation.</li><li>Order on its own website. Give the names before and after, and the date of registration if you know it.</li><li>Choose the delivery: British Columbia's courier option costs ${h.mj(nm.bc.certUrgent, 'bc')} in place of ${h.mj(nm.bc.cert, 'bc')}.</li></ol>
<p>Not registered yet? The ${h.a('change-of-name', 'registration fees')} are on their own page.</p>`;
    },
  },
});
