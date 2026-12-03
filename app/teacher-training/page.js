import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import SiteImage from '@/components/SiteImage';
import LinkButton from '@/components/LinkButton';
import ClosingPanel from '@/components/ClosingPanel';
import { courses, practices } from '@/data/site';

export const metadata = {
  title: 'Yoga Teacher Training',
  description: 'Explore 100, 200 and 300 hour residential yoga teacher training courses at Bali Yogshala.',
};

export default function TeacherTraining() {
  return (
    <main id="main-content">
      <PageIntro
        title="Yoga teacher training in Bali"
        lead="Traditional practice, practical teaching skills and a residential learning community."
        action={<LinkButton href="/apply">Apply now</LinkButton>}
      />

      <section className="inner-section training-index">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Choose your course</h2>
            <p>Each programme includes accommodation and meals, with shared and private room options.</p>
          </div>
          <div className="course-index-list">
            {courses.map((course) => (
              <article key={course.slug} data-reveal>
                <SiteImage name={course.thumbnail} alt={course.title} position="center top" />
                <div className="course-index-title">
                  <h3>{course.shortName}</h3>
                  <p>{course.summary}</p>
                </div>
                <dl>
                  <div><dt>Duration</dt><dd>{course.duration}</dd></div>
                  <div><dt>Shared room</dt><dd>{course.shared}</dd></div>
                </dl>
                <Link href={`/teacher-training/${course.slug}`} prefetch={false} className="button button-outline">View course</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section curriculum-band on-dark">
        <div className="container curriculum-layout">
          <div data-reveal>
            <h2>What you will learn</h2>
            <p>Thoughtful theory and hands-on practice build both personal understanding and teaching confidence.</p>
            <SiteImage name="practice-teaching" alt="Teaching practice at Bali Yogshala" sizes="(max-width: 700px) 100vw, 42vw" />
          </div>
          <div className="curriculum-list" data-reveal>
            {practices.map((practice) => (
              <article key={practice.name}>
                <h3>{practice.name}</h3>
                <p>{practice.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section training-included">
        <div className="container included-layout">
          <div className="included-images" data-reveal>
            <SiteImage name="stay-6" alt="Accommodation for Bali Yogshala students" sizes="(max-width: 700px) 50vw, 25vw" />
            <SiteImage name="food-2" alt="Vegetarian meals at Bali Yogshala" sizes="(max-width: 700px) 50vw, 25vw" />
          </div>
          <div data-reveal>
            <h2>Your residential stay</h2>
            <p>Practice, study, meals and rest all have their place in the day.</p>
            <ul className="check-list">
              <li>Shared or private accommodation</li>
              <li>Three vegetarian meals a day</li>
              <li>Experienced teaching team</li>
              <li>Course certification as listed</li>
            </ul>
            <LinkButton href="/about#food-and-stay" variant="outline">See food and accommodation</LinkButton>
          </div>
        </div>
      </section>

      <ClosingPanel title="Find the right course for your practice" image="hero-2" />
    </main>
  );
}
