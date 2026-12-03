import PageIntro from '@/components/PageIntro';
import SiteImage from '@/components/SiteImage';
import LinkButton from '@/components/LinkButton';
import ClosingPanel from '@/components/ClosingPanel';
import Accordion from '@/components/Accordion';
import { faqs, teachers } from '@/data/site';

export const metadata = {
  title: 'About Bali Yogshala',
  description: 'Meet Bali Yogshala, its teaching approach, experienced yoga teachers, food and accommodation.',
};

export default function About() {
  return (
    <main id="main-content">
      <PageIntro
        title="About Bali Yogshala"
        lead="Authentic yoga learning, personal guidance and a close community in Bali."
      />

      <section className="inner-section about-story">
        <div className="container about-story-grid">
          <div data-reveal>
            <h2>Yoga beyond the physical practice</h2>
            <p>Bali Yogshala brings traditional teachings and practical skills together, helping students build confidence in practice and daily life.</p>
            <p>Training includes asana, pranayama, meditation, philosophy, anatomy and teaching methodology in a supportive setting.</p>
            <LinkButton href="/teacher-training" variant="outline">Explore teacher training</LinkButton>
          </div>
          <div className="about-story-photos" data-reveal>
            <SiteImage name="about-1" alt="Bali Yogshala teachers and graduates" sizes="(max-width: 700px) 100vw, 28vw" />
            <SiteImage name="about-2" alt="Students learning at Bali Yogshala" sizes="(max-width: 700px) 100vw, 28vw" />
          </div>
        </div>
      </section>

      <section className="inner-section about-values on-dark">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Traditional roots, modern learning</h2>
            <p>A complete approach that respects classical yoga while making each subject clear and practical.</p>
          </div>
          <div className="values-row" data-reveal>
            <article><h3>Experienced guidance</h3><p>Teachers support students through practice, feedback and individual questions.</p></article>
            <article><h3>Holistic instruction</h3><p>Movement, breath, meditation, philosophy and anatomy form one connected curriculum.</p></article>
            <article><h3>Personal development</h3><p>Self-awareness, discipline and emotional balance grow alongside practical skill.</p></article>
          </div>
        </div>
      </section>

      <section className="inner-section about-teachers" id="teachers">
        <div className="container">
          <div className="section-heading compact-heading" data-reveal>
            <h2>Meet your teachers</h2>
            <p>Learn from teachers with traditional knowledge, academic study and international experience.</p>
          </div>
          <div className="teacher-profiles">
            {teachers.map((teacher, index) => (
              <article key={teacher.name} data-reveal className={index % 2 ? 'is-reversed' : ''}>
                <SiteImage name={teacher.image} alt={teacher.name} sizes="(max-width: 700px) 100vw, 40vw" position="center top" />
                <div>
                  <h3>{teacher.name}</h3>
                  <strong>{teacher.role}</strong>
                  <p>{teacher.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section about-stay" id="food-and-stay">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Food and accommodation</h2>
            <p>Simple comforts and fresh vegetarian meals help you rest, recover and focus on your practice.</p>
          </div>
          <div className="stay-grid" data-reveal>
            <article>
              <SiteImage name="food-1" alt="Fresh vegetarian food" sizes="(max-width: 700px) 100vw, 50vw" />
              <div><h3>Fresh, sattvic meals</h3><p>Wholesome vegetarian food supports energy, recovery and mindful living.</p></div>
            </article>
            <article>
              <SiteImage name="stay-6" alt="Comfortable student room" sizes="(max-width: 700px) 100vw, 50vw" />
              <div><h3>A peaceful place to rest</h3><p>Shared and private rooms offer attached washrooms and a practical space to recharge.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="inner-section faq-section">
        <div className="container faq-layout">
          <div data-reveal>
            <h2>Questions about the school</h2>
            <p>What to know before choosing your course or retreat.</p>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      <ClosingPanel title="Learn, practise and grow with us" image="gallery-8" />
    </main>
  );
}
