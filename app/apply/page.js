import { Suspense } from 'react';
import EnquiryForm from '@/components/EnquiryForm';

export const metadata = {
  title: 'Apply Now',
  description: 'Apply to Bali Yogshala for a yoga teacher training course or residential yoga retreat.',
};

export default function Apply() {
  return (
    <main id="main-content">
      <section className="apply-page fit-footer">
        <div className="container apply-layout">
          <div className="apply-intro" data-reveal>
            <h1>Apply to Bali Yogshala</h1>
            <p>Share your programme and preferred month. The school can then confirm availability and next steps.</p>
            <ul className="check-list">
              <li>100, 200 and 300 hour training</li>
              <li>Five and seven day retreats</li>
              <li>Residential programmes with meals</li>
              <li>Shared and private room options</li>
            </ul>
          </div>
          <div className="form-panel" data-reveal>
            <Suspense fallback={<div className="form-loading">Loading application form…</div>}>
              <EnquiryForm mode="apply" />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
