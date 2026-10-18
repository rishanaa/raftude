'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowDownUp, Scissors, Tag, Truck, X } from 'lucide-react';

const asset = (name: string) => `/images/home/${name}.webp`;
const whatsapp = (subject: string) => `https://wa.me/918848645002?text=${encodeURIComponent(`Hello Raftude, I would like to enquire about ${subject}. Please share the customization options and wholesale pricing.`)}`;

const categories = [
  { name: 'Trekking Bag', image: 'trekking', description: 'Customizable trekking bags for outdoor journeys, teams and your brand.' },
  { name: 'Travel Bag', image: 'travel', description: 'Personalized travel bags made for your journeys and branding needs.' },
  { name: 'Laptop Bag', image: 'laptop', description: 'Customize your laptop bags with the materials, details and branding you need.' },
  { name: 'Handbag Women', image: 'handbags', description: 'Choose stylish handbags and personalize them for your brand.' },
  { name: 'Women Backpack', image: 'women-backpack', description: 'Customizable women’s backpacks designed to match your style and branding.' },
  { name: 'Ladies Sling Bag', image: 'sling', description: 'Personalized sling bags with your choice of finish and branding.' },
  { name: 'Gents Cross Bag', image: 'cross-body', description: 'Custom cross-body bags designed around your everyday needs.' },
  { name: 'Gents Side Bag', image: 'side-bag', description: 'Practical side bags, customized with your own brand identity.' },
];
const features = [
  ['durable', 'Durable', 'Materials'], ['branding', 'Custom', 'Branding'], ['bulk', 'Bulk', 'Production'],
  ['pricing', 'Affordable', 'Pricing'], ['craft', 'Skilled', 'Craftsmanship'], ['fast', 'Fast', 'Turnaround'], ['delivery', 'Pan-India', 'Delivery'],
];
const craft = [
  { image: 'precision', title: 'Crafted With Precision', text: 'Every bag is shaped with expert workmanship and attention to detail.' },
  { image: 'materials', title: 'Built To Last', text: 'We use durable materials and strict quality standards for long-term performance.' },
  { image: 'partner', title: 'Your Trusted Bag Partner', text: 'From custom designs to bulk manufacturing we bring your ideas to life.' },
];
const services = [
  { image: 'export', Icon: ArrowDownUp, title: 'Manufacturing & Export', text: 'We design, manufacture, and export every type of bag with precision, durability, and international standards.' },
  { image: 'customization', Icon: Scissors, title: 'Bag Customization', text: 'Choose your materials, style, size, and branding. Get premium, personalized bags made exactly to your needs.' },
  { image: 'private-label', Icon: Tag, title: 'Private Label & OEM', text: 'Bring your own brand to life with us. We customize designs, materials, & branding to match your vision perfectly.' },
  { image: 'production', Icon: Truck, title: 'Fast Bulk Production', text: 'We handle large-quantity orders quickly and efficiently. Your bags are produced with quality and delivered on time.' },
];
const slides = [
  { title: <>Endless Bag Choices<br />At Wholesale Deals</>, text: 'Choose from a wide range of high-quality bags in every style and size. Perfect for retailers, businesses, or bulk buyers looking for the best deals. Reliable quality, fast delivery, and prices you’ll love.', href: whatsapp('wholesale bags'), cta: 'Enquire Now', image: 'hero', imageHeight: 1142, alt: 'An adventurer carrying a trekking backpack, with travel bags on a red graphic backdrop' },
  { title: <>Explore Our Wide Range<br />Of Bag Collections</>, text: 'From everyday essentials to adventure-ready gear, we’ve got a bag for every journey. Premium quality, stylish designs, and built to last. Find the perfect fit for your lifestyle - right here.', href: '#categories-heading', cta: 'View Products', image: 'hero-collections', imageHeight: 1245, alt: 'A woman wearing headphones and carrying a cream backpack, surrounded by bag illustrations on a red diamond backdrop' },
  { title: <>Personalized Bags For<br />Your Brand</>, text: 'From logo printing to complete custom designs, we bring your ideas to life with precision and creativity. Our bags are high-quality, durable, and fully customizable.', href: whatsapp('personalized bags for my brand'), cta: 'Enquire Now', image: 'hero-personalized', imageHeight: 1245, alt: 'A man carrying a personalized leather briefcase alongside photo-printed bags on a red backdrop' },
];

function ServiceCard({ image, Icon, title, text, showMobileAction = false }: typeof services[number] & { showMobileAction?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const open = expanded || hovered;
  const enquiry = `https://wa.me/918848645002?text=${encodeURIComponent(`Hi, I need more info about ${title}. Please share the details and bulk order options.`)}`;

  return <article className={`service-card service-${image}${open ? ' is-open' : ''}`}
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onKeyDown={event => { if (event.key === 'Escape') { setExpanded(false); setHovered(false); event.currentTarget.querySelector('button')?.focus(); } }}>
    <Image unoptimized className="service-background" src={asset(image)} alt="" fill sizes="(max-width: 680px) 92vw, 25vw" />
    <div className="service-content"><Icon aria-hidden="true" size={68} strokeWidth={3} /><div className="service-summary" aria-hidden={open}><h3>{title}</h3><p>{text}</p></div>{showMobileAction && <a className="service-mobile-action" href={enquiry} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp about ${title}`}>Chat On WhatsApp</a>}</div>
    <button className="service-trigger" type="button" aria-label={`More information about ${title}`} aria-expanded={open} aria-controls={`service-panel-${image}`} onClick={() => setExpanded(current => !current)} />
    <div className="service-panel" id={`service-panel-${image}`} hidden={!open}>
      <h3>{title}</h3><p>Feel Free To Reach Us On WhatsApp For More Details And Bulk Order Enquiries.</p>
      <a className="service-action" href={enquiry} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp about ${title}`}>Chat On WhatsApp</a>
    </div>
  </article>;
}
export function ServicesGrid({ showMobileAction = false }: { showMobileAction?: boolean }) { return <div className="service-grid">{services.map(service => <ServiceCard key={service.image} {...service} showMobileAction={showMobileAction} />)}</div>; }

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSlide(current => (current + 1) % slides.length);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [slide]);

  return <div className="home">
    <section className={`home-hero hero-slide-${slide + 1}`} aria-roledescription="carousel" aria-label="Raftude bag collections">
      <div className="hero-row">
        <div className="hero-copy" aria-live="polite" aria-atomic="true"><h1>{slides[slide].title}</h1><p>{slides[slide].text}</p><a className="enquire-button" href={slides[slide].href} target={slides[slide].href.startsWith('#') ? undefined : '_blank'} rel={slides[slide].href.startsWith('#') ? undefined : 'noopener noreferrer'}>{slides[slide].cta}</a></div>
        <div className="hero-art"><Image unoptimized src={asset(slides[slide].image)} alt={slides[slide].alt} width={1404} height={slides[slide].imageHeight} priority sizes="(max-width: 680px) 90vw, 55vw" /></div>
      </div>
      <div className="hero-dots" aria-label="Choose promotion">{slides.map((_, index) => <button key={index} type="button" aria-label={`Show promotion ${index + 1}`} aria-pressed={slide === index} onClick={() => setSlide(index)}><span /></button>)}</div>
    </section>

    <section className="home-categories home-container" aria-labelledby="categories-heading"><h2 id="categories-heading" className="section-title">Top Categories</h2>
      <div className="category-grid">{categories.map((item, index) => <article className={`category-card${selected === index ? ' is-expanded' : ''}`} key={item.image}>
        <button className="category-trigger" type="button" aria-expanded={selected === index} aria-controls={`category-${index}`} onClick={() => setSelected(selected === index ? null : index)}>
          <Image unoptimized src={asset(item.image)} alt={item.name} width={500} height={590} sizes="(max-width: 680px) 45vw, (max-width: 1000px) 22vw, 250px" />
          <h3>{item.name}</h3>
        </button>
        <div className="category-details" id={`category-${index}`} hidden={selected !== index} onKeyDown={event => { if (event.key === 'Escape') { setSelected(null); event.currentTarget.parentElement?.querySelector('button')?.focus(); } }}>
          <div className="category-detail-heading"><h3>{item.name}</h3><button type="button" aria-label={`Close ${item.name} details`} onClick={() => setSelected(null)}><X size={16} /></button></div>
          <p>{item.description}</p><a href={whatsapp(item.name)} target="_blank" rel="noopener noreferrer">Chat On WhatsApp</a>
        </div>
      </article>)}</div>
    </section>

    <section className="home-features home-container" aria-labelledby="features-heading"><h2 className="section-title" id="features-heading">Our Features</h2><ul className="feature-grid">{features.map(([image, first, last]) => <li key={image}><Image unoptimized src={asset(image)} alt="" width={100} height={100} /><h3>{first}<br />{last}</h3></li>)}</ul></section>

    <section className="craft-grid home-container" aria-label="Our craftsmanship">{craft.map(item => <article key={item.image}><Image unoptimized src={asset(item.image)} alt={item.title === 'Crafted With Precision' ? 'A craftsman stitching leather with a sewing machine' : item.title === 'Built To Last' ? 'Leather working tools and durable materials' : 'Custom backpack designs with your brand logo'} width={720} height={482} sizes="(max-width: 680px) 92vw, 30vw" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</section>

    <section className="home-services home-container" aria-labelledby="services-heading"><h2 className="section-title" id="services-heading">Our Services</h2><div className="service-grid">{services.map(service => <ServiceCard key={service.image} {...service} />)}</div></section>
  </div>;
}


