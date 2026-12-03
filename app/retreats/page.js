import PageIntro from '@/components/PageIntro';
import RetreatExplorer from '@/components/RetreatExplorer';
import SiteImage from '@/components/SiteImage';
import ClosingPanel from '@/components/ClosingPanel';
import Accordion from '@/components/Accordion';
import { faqs, practices } from '@/data/site';

export const metadata = {
  title: 'Yoga Retreats',
  description: 'Five and seven day residential yoga retreats in Bali with practice, meals, accommodation and flexible dates.',
};

export default function Retreats() {
  return (
    <main id="main-content" className="retreat-detail">
      <PageIntro
        title="Yoga retreats in Bali"
        lead="Guided practice, nourishing food, comfortable rooms and unhurried time for yourself."
      />

      <section className="inner-section retreat-options">
        <div className="container" data-reveal>
          <RetreatExplorer />
        </div>
      </section>

      <section className="inner-section retreat-experience on-dark">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Practice and experience Bali</h2>
            <p>Yoga, breathwork, meditation, workshops and selected outdoor experiences shape each retreat.</p>
          </div>
          <div className="retreat-practice-grid" data-reveal>
            {[practices[0], practices[4], practices[2], practices[5]].map((practice) => (
              <article key={practice.name}>
                <SiteImage name={practice.image} alt={practice.name} sizes="(max-width: 700px) 50vw, 25vw" />
                <h3>{practice.name}</h3>
              </article>
            ))}
          </div>
          <p className="retreat-note">Outdoor activities depend on weather and transport and are planned week by week.</p>
        </div>
      </section>

      <section className="inner-section retreat-included">
        <div className="container retreat-included-grid">
          <div data-reveal>
            <h2>Included in your retreat</h2>
            <ul className="check-list">
              <li>Private or shared accommodation</li>
              <li>Three vegetarian meals each day</li>
              <li>Guided yoga, pranayama and meditation</li>
              <li>Free airport pickup</li>
              <li>Flexible retreat start dates</li>
            </ul>
          </div>
          <div data-reveal>
            <h2>Not included</h2>
            <ul className="plain-list">
              <li>Visa fees</li>
              <li>Airfare</li>
              <li>Personal expenses</li>
            </ul>
            <p>Vegan, raw and gluten-free options are listed for retreats. Confirm dietary needs before arrival.</p>
          </div>
          <SiteImage name="food-2" alt="Vegetarian retreat meals" sizes="(max-width: 700px) 100vw, 33vw" />
        </div>
      </section>

      <section className="inner-section faq-section">
        <div className="container faq-layout">
          <div data-reveal>
            <h2>Plan your retreat</h2>
            <p>Beginners and experienced practitioners are both welcome.</p>
          </div>
          <Accordion items={[faqs[0], faqs[2], faqs[3], faqs[4]]} />
        </div>
      </section>

      <ClosingPanel title="Make time for practice and rest" text="Choose five days or a full week and ask us about flexible start dates." image="gallery-6" />
    </main>
  );
}
