import PageIntro from '@/components/PageIntro';
import LinkButton from '@/components/LinkButton';
import ClosingPanel from '@/components/ClosingPanel';

export const metadata = {
  title: 'Course Payment',
  description: 'Deposit, payment method, early bird and cancellation information published by Bali Yogshala.',
};

export default function Payment() {
  return (
    <main id="main-content">
      <PageIntro
        title="Course payment"
        lead="Deposit, balance and transfer information for teacher training and retreat bookings."
        action={<LinkButton href="/contact">Request payment instructions</LinkButton>}
      />

      <section className="inner-section payment-options">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Payment options</h2>
            <p>Contact the school before making a payment so your course, dates and current fee can be confirmed.</p>
          </div>
          <div className="payment-grid" data-reveal>
            <article><h3>Deposit</h3><strong>USD 300–400</strong><p>An advance payment is required to confirm your seat.</p></article>
            <article><h3>PayPal</h3><strong>Deposit payments</strong><p>The published PayPal ID is info@baliyogshala.com. Full payment by PayPal is not accepted.</p></article>
            <article><h3>Bank and money transfer</h3><strong>On confirmation</strong><p>Bank transfer, Western Union and scan-pay options are listed by the school.</p></article>
          </div>
        </div>
      </section>

      <section className="inner-section payment-details on-dark">
        <div className="container payment-detail-grid">
          <div data-reveal>
            <h2>Balance and early bird</h2>
            <ul className="check-list">
              <li>The remaining course fee is due on arrival.</li>
              <li>Arrival payments can be made in cash or by card.</li>
              <li>A 2% additional charge applies to card payments.</li>
              <li>The source lists early bird discounts of $50 three months before and $100 six months before.</li>
            </ul>
          </div>
          <div data-reveal>
            <h2>Cancellations and transfers</h2>
            <p>Fees are listed as non-refundable. A cancelled booking may be postponed to a later course within two years without a new deposit.</p>
            <p>If the school changes the schedule, a transfer may be requested at least 20 days before the course starts.</p>
          </div>
        </div>
      </section>

      <section className="inner-section payment-help">
        <div className="container payment-help-inner" data-reveal>
          <h2>Confirm before you pay</h2>
          <p>Ask for your current course fee, available room and the correct payment details directly from Bali Yogshala.</p>
          <LinkButton href="/contact">Contact Bali Yogshala</LinkButton>
        </div>
      </section>

      <ClosingPanel title="Ready to reserve your place?" text="Start with your application and confirm the deposit details with the school." image="hero-1" />
    </main>
  );
}
