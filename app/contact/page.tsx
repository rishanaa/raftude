import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import ContactForm from '@/components/contact-form';
import './contact.css';

export const metadata = pageMetadata('Contact Our Bag Factory in Manjeri, Kerala', 'Contact Raftude Bags in Mullampara, Manjeri, Kerala for wholesale and custom bag orders. Call +91 8848645002 or email raftudemji@gmail.com.', '/contact');
const whatsapp = 'https://wa.me/918848645002?text=' + encodeURIComponent('Hi, I need more info about your bags and customization services. Please share the details.');
const maps = 'https://www.google.com/maps/place/Raftude+bag+manufacturing+wholesale/@11.105229,76.108768,17z/data=!4m8!3m7!1s0x3ba6353191d2392f:0xbbd2a7f057565bf0!8m2!3d11.1052237!4d76.1113429!9m1!1b1!16s%2Fg%2F11spp4v6xs';

export default function Contact() {
  return <div className="contact-page">
    <section className="contact-hero" aria-labelledby="contact-title"><div className="contact-hero-backdrop" /><h1 id="contact-title">Connect With Us</h1><Image unoptimized src="/images/contact/hero.webp" alt="A model carrying a tan leather backpack" width={1138} height={1280} priority sizes="(max-width:680px) 100vw, 58vw" /></section>
    <section className="contact-details" aria-labelledby="get-in-touch"><div className="contact-info"><h2 id="get-in-touch">Get In Touch</h2><p>We’d love to hear from you and discuss your requirements. Get in touch with us for enquiries, support, or collaborations.</p><ul>
      <li><span className="contact-symbol"><Phone aria-hidden="true" /></span><div><span>Call Our Team At :</span><a href="tel:+918848645002">8848645002, 9633798366</a></div></li>
      <li><span className="contact-symbol"><MessageCircle aria-hidden="true" /></span><div><span>WhatsApp Us At :</span><a href={whatsapp} target="_blank" rel="noopener noreferrer">8848645002, 9633798366</a></div></li>
      <li><span className="contact-symbol"><Mail aria-hidden="true" /></span><div><span>Email Us At :</span><a href="mailto:raftudemji@gmail.com">raftudemji@gmail.com</a></div></li>
    </ul><address className="contact-address">RaftuDe Global Leather<br />Mullampara Town, Manjeri<br />Malappuram, Kerala 676121, India</address></div><ContactForm /></section>
    <section className="contact-location" aria-label="Raftude location"><iframe title="Raftude bag manufacturing wholesale location on Google Maps" src="https://maps.google.com/maps?q=Raftude%20bag%20manufacturing%20wholesale%2C%20Manjeri&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a href={maps} target="_blank" rel="noopener noreferrer"><MapPin size={20} aria-hidden="true" />Open Raftude In Google Maps ↗</a></section>
    <section className="contact-connect"><h2>Connect With Us</h2><p>Send us a message on WhatsApp to receive detailed information<br /> and personalized assistance.</p><a href={whatsapp} target="_blank" rel="noopener noreferrer">Message Us On WhatsApp</a></section>
  </div>;
}
