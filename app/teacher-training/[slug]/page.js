import { notFound } from 'next/navigation';
import PageIntro from '@/components/PageIntro';
import SiteImage from '@/components/SiteImage';
import LinkButton from '@/components/LinkButton';
import ClosingPanel from '@/components/ClosingPanel';
import Accordion from '@/components/Accordion';
import { courses, faqs } from '@/data/site';

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  if (!course) return {};
  return { title: course.shortName, description: course.summary };
}

export default async function CoursePage({ params }) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  if (!course) notFound();

  return (
    <main id="main-content" className="course-detail">
      <PageIntro
        title={course.title}
        lead={course.summary}
        action={<LinkButton href={`/apply?program=${course.shortName}`}>Apply for this course</LinkButton>}
      />

      <section className="inner-section course-overview">
        <div className="container course-overview-grid">
          <div className="course-overview-photo" data-reveal>
            <SiteImage name={course.image} alt={course.title} sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
          <div data-reveal>
            <h2>Course overview</h2>
            <p>{course.overview}</p>
            <dl className="course-facts">
              <div><dt>Duration</dt><dd>{course.duration}</dd></div>
              <div><dt>Course dates</dt><dd>{course.dates}</dd></div>
              <div><dt>Language</dt><dd>{course.language}</dd></div>
              <div><dt>Module</dt><dd>{course.module}</dd></div>
              <div><dt>Level</dt><dd>{course.level}</dd></div>
              <div><dt>Certification</dt><dd>{course.certification}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="inner-section course-fees on-dark">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Course dates and fees</h2>
            <div>
              <p>{course.dates}. Residential course fees include meals.</p>
              <LinkButton href={`/apply?program=${course.shortName}`} variant="light">Check availability</LinkButton>
            </div>
          </div>
          <div className="price-row" data-reveal>
            <article>
              <h3>Shared room</h3>
              <strong>{course.shared}</strong>
              <p>Residential accommodation with meals.</p>
            </article>
            <article>
              <h3>Private room</h3>
              <strong>{course.private}</strong>
              <p>Private accommodation with meals.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="inner-section course-syllabus">
        <div className="container syllabus-layout">
          <div data-reveal>
            <h2>Course syllabus</h2>
            <p>Traditional knowledge and practical application are taught together.</p>
            <SiteImage name="practice-anatomy" alt="Yoga anatomy and practical study" sizes="(max-width: 700px) 100vw, 40vw" />
          </div>
          <ul className="syllabus-list" data-reveal>
            {course.syllabus.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="inner-section course-outcomes">
        <div className="container outcomes-layout">
          <div data-reveal>
            <h2>Who can join</h2>
            <ul className="check-list">{course.who.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div data-reveal>
            <h2>What you will gain</h2>
            <ul className="check-list">{course.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <SiteImage name="about-3" alt="Bali Yogshala students after completing their course" sizes="(max-width: 700px) 100vw, 33vw" />
        </div>
      </section>

      <section className="inner-section faq-section">
        <div className="container faq-layout">
          <div data-reveal>
            <h2>Questions before you join</h2>
            <p>Key details about experience, course choice and residential life.</p>
            <LinkButton href="/contact" variant="outline">Ask a question</LinkButton>
          </div>
          <Accordion items={faqs.slice(0, 4)} />
        </div>
      </section>

      <ClosingPanel title={`Apply for the ${course.shortName} course`} text="Share your preferred month and room choice to begin your application." image="gallery-7" />
    </main>
  );
}
