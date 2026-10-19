'use client';

import { useState, type FormEvent } from 'react';

export default function ContactForm() {
  const [draft, setDraft] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !subject) return;
    const body = `Hi Raftude,\n\n${message || 'I would like more information about ' + subject + '.'}\n\nName: ${name}\nEmail: ${email}`;
    const url = `mailto:raftudemji@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(url);
    window.location.href = url;
  }
  return <form className="contact-form" onSubmit={submit} aria-labelledby="contact-form-title"><h2 id="contact-form-title">Your Detail</h2><div className="contact-fields">
    <label>Name <span aria-hidden="true">*</span><input name="name" autoComplete="name" placeholder="Your Name" required maxLength={100} pattern=".*\S.*" /></label>
    <label>Email <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" placeholder="Your Email" required maxLength={254} /></label>
    <label className="contact-field-wide">Subject <span aria-hidden="true">*</span><input name="subject" placeholder="Message Subject" required maxLength={150} pattern=".*\S.*" /></label>
    <label className="contact-field-wide">Comments / Questions<textarea name="message" placeholder="Your Message" rows={4} maxLength={2500} /></label>
  </div><button type="submit">Send Message</button><p className="contact-form-note">Opens your email app with your message ready to send.</p>{draft && <p className="contact-form-status" role="status">Your message is ready in your email app. If it didn’t open, <a href={draft}>open the email draft</a> or use WhatsApp below.</p>}</form>;
}
