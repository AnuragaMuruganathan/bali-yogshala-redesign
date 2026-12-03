'use client';

import { useSearchParams } from 'next/navigation';
import { courses, retreats, site } from '@/data/site';

export default function EnquiryForm({ mode = 'contact' }) {
  const searchParams = useSearchParams();
  const requested = searchParams.get('program') || '';
  const apply = mode === 'apply';

  function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      `Namaste Bali Yogshala, I would like to ${apply ? 'apply for a programme' : 'make an enquiry'}.`,
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      apply ? `Country: ${data.get('country')}` : null,
      `Programme: ${data.get('program')}`,
      apply ? `Preferred month: ${data.get('month')}` : null,
      `Message: ${data.get('message') || 'Please share availability and next steps.'}`,
    ].filter(Boolean);
    const url = `https://wa.me/${site.phone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="enquiry-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        {apply && (
          <label>
            <span>Country</span>
            <input name="country" autoComplete="country-name" required />
          </label>
        )}
        <label>
          <span>Programme</span>
          <select name="program" defaultValue={requested} required>
            <option value="" disabled>Select a programme</option>
            <optgroup label="Teacher training">
              {courses.map((course) => <option value={course.shortName} key={course.slug}>{course.shortName}</option>)}
            </optgroup>
            <optgroup label="Yoga retreats">
              {retreats.map((retreat) => <option value={retreat.id} key={retreat.id}>{retreat.title}</option>)}
            </optgroup>
          </select>
        </label>
        {apply ? (
          <label>
            <span>Preferred month</span>
            <input name="month" type="month" required />
          </label>
        ) : (
          <label>
            <span>Preferred start</span>
            <input name="month" type="text" placeholder="If known" />
          </label>
        )}
        <label className="form-message">
          <span>Message</span>
          <textarea name="message" rows={apply ? 3 : 4} placeholder={apply ? 'Experience, room preference or questions' : 'How can the school help?'} />
        </label>
      </div>
      <button className="button button-primary form-submit" type="submit">
        {apply ? 'Continue application on WhatsApp' : 'Send enquiry on WhatsApp'}
      </button>
      <p className="form-note">This opens WhatsApp with your details. This website does not store your information.</p>
    </form>
  );
}
