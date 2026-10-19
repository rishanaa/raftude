import { pageMetadata } from '@/lib/seo';
import './terms.css';

export const metadata = pageMetadata('Terms & Conditions', 'Read Raftude Bags terms for wholesale and custom bag manufacturing: minimum orders, payments, sample approval, delivery and defect claims.', '/terms-and-conditions');

const commercialTerms = [
  ['Minimum Order Quantity (MOQ)', '100 Units per model/design', 'Strict factory floor batch minimum'],
  ['Advance Deposit', '50% of total invoiced amount', 'Required before cutting & assembly commences'],
  ['Balance Payment', 'Remaining 50% prior to dispatch', 'Released upon dispatch clearance / packing'],
  ['Production Lead Time', 'Agreed prior to advance receipt', 'Calculated based on active production queue'],
  ['Sample / Branding Approval', 'Written sign-off mandatory', 'No design alterations permitted after cutting'],
  ['Order Cancellation', 'Strictly non-refundable once started', 'Applies to all customized & branded goods'],
  ['Inspection Window', 'Within 5 calendar days of delivery', 'Discrepancies reported with photo/video evidence'],
];

const sections = [
  { number: 3, title: 'Minimum Order Quantity (MOQ)', paragraphs: ['Our standard Minimum Order Quantity (MOQ) is strictly 100 pieces per model or design. Because our manufacturing involves bespoke pattern cutting, customized tooling, and bulk raw material allocation, smaller quantities cannot be accommodated under wholesale production rates.'] },
  { number: 4, title: 'Pricing, Invoicing & Taxes', paragraphs: ['All prices quoted are in Indian Rupees (INR) unless otherwise agreed for export orders. Quotations remain valid for 15 calendar days from issuance. Applicable taxes (such as GST), specialized packaging requests, and freight/logistics charges will be itemized on the formal proforma invoice.'] },
  { number: 5, title: 'Payment Terms & Schedule', paragraphs: [
    '50% Advance Deposit: An advance payment equal to 50% of the total order value is mandatory upon order confirmation. Production commences strictly after the 50% advance has cleared in our bank account.',
    'Pre-Agreed Timelines: Before accepting the advance deposit, our team reviews current workshop capacity and communicates the estimated delivery schedule to the Client. The advance is accepted only after mutual consent on this timeframe.',
    '50% Balance Settlement: The remaining 50% balance payment must be settled in full upon completion of production and prior to final dispatch of the consignment from our Manjeri facility.',
  ] },
  { number: 6, title: 'Production Timeline & Scheduling Dynamics', paragraphs: ['Estimated production and delivery dates are calculated based on raw material availability, technical customization details, and ongoing production batches running in the factory. If unexpected factory adjustments or material supply constraints arise, we communicate updated schedules promptly. Dispatch clearance takes place immediately upon balance settlement.'] },
  { number: 7, title: 'Custom Branding, Specifications & Sample Approval', paragraphs: [
    'Branding Artwork: Clients must supply vector artwork for embroidery, screen printing, debossing, or metal/PVC badges.',
    'Confirmation Sign-Off: Pre-production digital mockups or physical prototype samples must be reviewed and approved in writing by the Client prior to bulk cutting.',
    'Finality of Specifications: Once the approved prototype enters mass production, no alterations to dimensions, fabric colors, or branding elements can be accommodated.',
  ] },
  { number: 8, title: 'Packaging, Shipping & Pan-India Dispatch', paragraphs: ['Finished goods are carefully packaged in export-grade protective cartons. We facilitate Pan-India shipping through verified commercial logistics and surface cargo partners. Transit tracking details will be provided upon dispatch. Risk of loss passes to the carrier upon handover at our factory premises.'] },
  { number: 9, title: 'Cancellation & Refund Policy', paragraphs: ['Because all orders involve customized manufacturing, specialized material procurement, and client-specific branding, orders cannot be cancelled and advance payments are strictly non-refundable once raw materials have been cut or customized production has started.'] },
  { number: 10, title: 'Quality Inspection & Defect Claims', paragraphs: ['We take pride in our workmanship. Upon receiving the shipment, the Client must inspect all goods. Any claim regarding manufacturing defects, stitching flaws, or quantity discrepancies must be notified to us in writing within 5 calendar days of receipt, supported by clear photographic or video evidence. Genuine manufacturing defects will be rectified or credited following mutual inspection.'] },
  { number: 11, title: 'Force Majeure & Limitation of Liability', paragraphs: ['RaftuDe Global Leather shall not be held liable for failure or delay in fulfilling production or delivery schedules due to circumstances beyond reasonable control, including natural disasters, extreme weather, logistics strikes, power grid failures, or nationwide supply chain interruptions.'] },
  { number: 12, title: 'Governing Law & Jurisdiction', paragraphs: ['These terms and all commercial transactions shall be governed by and construed in accordance with the laws of India. Any legal dispute or proceeding arising out of or in connection with an order shall be subject exclusively to the jurisdiction of the competent courts in Manjeri, Malappuram District, Kerala, India.'] },
];

export default function TermsAndConditions() {
  return <div className="terms-page"><article className="terms-document">
    <header className="terms-heading"><p className="terms-brand">RaftuDe Global Leather</p><h1>Terms &amp; Conditions</h1><p className="terms-subtitle">Terms &amp; Conditions of Supply &amp; Manufacturing</p><dl className="terms-meta"><div><dt>Business Entity</dt><dd>RaftuDe Global Leather</dd></div><div><dt>Location</dt><dd>Manjeri, Malappuram, Kerala, India</dd></div><div><dt>Applicability</dt><dd>B2B Wholesale, OEM &amp; Custom Bags</dd></div><div><dt>Effective Date</dt><dd>October 2026 (Version 2.1)</dd></div></dl></header>
    <section aria-labelledby="terms-1"><h2 id="terms-1">1. Overview &amp; Agreement Scope</h2><p>These Terms and Conditions govern all quotations, manufacturing orders, private labeling, OEM production, and wholesale supply contracts entered into with RaftuDe Global Leather (&quot;Manufacturer&quot;, &quot;we&quot;, &quot;us&quot;). By confirming a purchase order or remitting an advance deposit, the Client (&quot;Buyer&quot;, &quot;you&quot;) unconditionally accepts and agrees to be bound by these provisions.</p></section>
    <section aria-labelledby="terms-2"><h2 id="terms-2">2. Key Commercial Summary</h2><div className="terms-table-wrap" tabIndex={0} role="region" aria-label="Commercial terms summary. Scroll horizontally on small screens."><table><thead><tr><th scope="col">Commercial Term</th><th scope="col">Requirement / Policy</th><th scope="col">Operational Note</th></tr></thead><tbody>{commercialTerms.map(([term,policy,note]) => <tr key={term}><th scope="row">{term}</th><td>{policy}</td><td>{note}</td></tr>)}</tbody></table></div></section>
    {sections.map(section => <section key={section.number} aria-labelledby={`terms-${section.number}`}><h2 id={`terms-${section.number}`}>{section.number}. {section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
    
  </article></div>;
}
