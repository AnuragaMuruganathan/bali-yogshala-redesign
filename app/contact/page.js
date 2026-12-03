import { Suspense } from 'react';
import EnquiryForm from '@/components/EnquiryForm';
import { site } from '@/data/site';

export const metadata = {
  title: 'Contact',
  description: 'Contact Bali Yogshala about yoga teacher training, retreats, dates, rooms and course fees.',
};

export default function Contact() {
  return (
    <main id="main-content">
      <section className="contact-page fit-footer">
        <div className="container contact-layout">
          <div className="contact-details" data-reveal>
            <h1>Quick enquiry</h1>
            <p>Ask about courses, retreats, room options or flexible dates.</p>
            <address>
              <a href={`mailto:${site.email}`}>
                <span>Email</span>
                <strong>{site.email}</strong>
              </a>
              <a href={`https://wa.me/${site.phone}`} target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <strong>{site.phoneDisplay}</strong>
              </a>
              <a href={site.mapUrl} target="_blank" rel="noreferrer">
                <span>Location</span>
                <strong>{site.location}</strong>
              </a>
            </address>
          </div>
          <div className="form-panel" data-reveal>
            <Suspense fallback={<div className="form-loading">Loading enquiry form…</div>}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
