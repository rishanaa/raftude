import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Tags, Boxes, BadgePercent, Scissors, Truck } from 'lucide-react';
import { ServicesGrid } from '@/components/home-page';
import './services.css';

export const metadata = pageMetadata('Custom Bag Manufacturing & Bulk Orders in India', 'Custom bag manufacturing in Manjeri, Kerala: corporate bags, logo branding, private label and wholesale production with pan-India delivery.', '/services');
const whatsapp = (message: string) => `https://wa.me/918848645002?text=${encodeURIComponent(message)}`;
const enquiry = whatsapp('Hi, I need more info about your bag manufacturing services. Please share the details and bulk order options.');
const googleReviews = 'https://www.google.com/maps/place/Raftude+bag+manufacturing+wholesale/@11.105229,76.108768,17z/data=!4m8!3m7!1s0x3ba6353191d2392f:0xbbd2a7f057565bf0!8m2!3d11.1052237!4d76.1113429!9m1!1b1!16s%2Fg%2F11spp4v6xs';
const reasons = [
  { Icon: ShieldCheck, title: 'Durable Materials', text: 'We use strong, high-quality materials to ensure long-lasting durability. Each bag is built to withstand daily use without compromising style.' },
  { Icon: Tags, title: 'Custom Branding', text: 'We offer complete custom branding to match your identity and style. From logo printing to detailed finishes, every bag reflects your brand.' },
  { Icon: Boxes, title: 'Bulk Production', text: 'We specialize in bulk bag production without compromising on quality. Large quantities are handled efficiently with consistent finishing.' },
  { Icon: BadgePercent, title: 'Affordable Pricing', text: 'Our pricing is designed to deliver the best value for your investment. High-quality bags at wholesale rates you can trust.' },
  { Icon: Scissors, title: 'Skilled Craftsmanship', text: 'Made by skilled hands, perfected through experience. Quality workmanship is at the heart of every product we create.' },
  { Icon: Truck, title: 'Pan-India Delivery', text: 'We deliver our products safely across all regions of India. Reliable pan-India shipping ensures your orders reach you on time.' },
];
// Excerpts verified on the Google listing on 18 October 2026; not a live review feed.
const reviews = [
  { name: 'hindh thalappil', initial: 'H', quote: 'The quality is top-notch, and the designs are super stylish.' },
  { name: 'Rafi Varangott', initial: 'R', quote: 'Very good customer service, Timely delivery' },
  { name: 'shameer kb', initial: 'S', quote: 'The stitching and finishing are perfect.' },
];

export default function Services() {
  return <div className="services-page">
    <section className="sp-hero" aria-labelledby="sp-title">
      <h1 id="sp-title">We Craft Premium, Custom-Designed Bags<br className="sp-desktop-break" /> That Elevate Your Brand<span className="sp-accent" aria-hidden="true">✦</span></h1>
      <div className="sp-hero-copy"><p>We manufacture high-quality, customizable bags for brands and bulk buyers. From design to delivery, every bag is crafted with precision and reliability. Your ideas, made with care, on time, every time.</p><a className="sp-chat" href={enquiry} target="_blank" rel="noopener noreferrer">Chat On WhatsApp</a></div>
      <div className="sp-hero-visual"><div className="sp-circle" /><Image unoptimized src="/images/services/hero.webp" alt="A model displaying a black Raftude briefcase and travel bag" width={1205} height={1280} priority sizes="(max-width: 680px) 100vw, 50vw" /></div>
      <div className="sp-experience"><span className="sp-stars" aria-label="5 stars">★★★★★</span><strong>10 Years</strong><span>Experience</span></div>
      <div className="sp-hero-actions"><a href="https://drive.google.com/uc?export=download&amp;id=1MinNwF32MJA-glzsDJJOwy028Kl8Sz7J" target="_blank" rel="noopener noreferrer">Download Brochure</a><Link href="/contact">Contact Us</Link></div>
    </section>
    <div className="sp-dark">
      <dl className="sp-stats">{[['30','Companies'],['10','Years Exp.'],['100','Retailers'],['10M','Clients']].map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}<span>+</span></dd></div>)}</dl>
      <section className="sp-services home-container" aria-labelledby="sp-services-title"><h2 id="sp-services-title">Our Services</h2><ServicesGrid showMobileAction /></section>
      <section className="sp-why" aria-labelledby="sp-why-title"><h2 id="sp-why-title">Why Choose Us</h2><div className="sp-reasons">{reasons.map(({Icon,title,text}) => <article key={title}><div><Icon size={64} strokeWidth={1.7} aria-hidden="true" /><h3>{title}</h3></div><p>{text}</p></article>)}</div></section>
      <section className="sp-order-guide home-container" aria-labelledby="sp-order-title"><h2 id="sp-order-title">Custom &amp; Wholesale Bag Manufacturing in India</h2><p>From our bag manufacturing facility in Manjeri, Malappuram, Kerala, Raftude Bags produces branded backpacks, laptop bags, travel bags and corporate bags for businesses, institutions and retailers across India.</p><div className="sp-order-faqs">
        <details><summary><span className="sp-faq-question">What is the minimum order quantity?</span><span className="sp-faq-toggle" aria-hidden="true" /></summary><p>Our wholesale manufacturing minimum is 100 pieces per model or design. Share your bag type, quantity and branding requirements so we can prepare a quotation.</p></details>
        <details><summary><span className="sp-faq-question">Can you add our logo or produce private label bags?</span><span className="sp-faq-toggle" aria-hidden="true" /></summary><p>Yes. We offer embroidery, screen printing, debossing and metal or PVC badges. Digital mockups or physical samples require your written approval before bulk cutting begins.</p></details>
        <details><summary><span className="sp-faq-question">How are payment and production scheduled?</span><span className="sp-faq-toggle" aria-hidden="true" /></summary><p>We agree the estimated production timeline before accepting the advance. Production starts after a 50% advance deposit clears; the remaining 50% is payable before dispatch. Lead time depends on materials, customization and the production queue.</p></details>
        <details><summary><span className="sp-faq-question">Do you deliver outside Kerala?</span><span className="sp-faq-toggle" aria-hidden="true" /></summary><p>Yes. We arrange pan-India dispatch through commercial logistics partners and share tracking details after dispatch.</p></details>
      </div></section>
      <section className="sp-reviews" aria-labelledby="sp-reviews-title"><h2 id="sp-reviews-title">Ratings &amp; Reviews</h2><div className="sp-rating"><strong>4.9</strong><span>Out Of 5<br />Stars</span><span className="sp-stars" aria-label="4.9 out of 5 stars">★★★★★</span></div><p className="sp-review-source"><a href={googleReviews} target="_blank" rel="noopener noreferrer">128 reviews on Google ↗</a><span>Rating checked 18 October 2026</span></p>
        <div className="sp-review-track" tabIndex={0} aria-label="Customer reviews. Scroll horizontally to see more.">{reviews.map(review => <article className="sp-review" key={review.name}><span className="sp-avatar" aria-hidden="true">{review.initial}</span><h3>{review.name}</h3><span className="sp-stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“{review.quote}”</blockquote><a href={googleReviews} target="_blank" rel="noopener noreferrer" aria-label={`Read ${review.name}'s review on Google`}>Google review excerpt ↗</a></article>)}</div>
      </section>
      <section className="sp-connect"><h2>Connect With Us</h2><p>Send us a message on WhatsApp to receive detailed information<br className="sp-desktop-break" /> and personalized assistance.</p><a href={enquiry} target="_blank" rel="noopener noreferrer">Message Us On WhatsApp</a></section>
    </div>
  </div>;
}
