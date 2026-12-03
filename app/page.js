import HeroCrossfade from '@/components/HeroCrossfade';
import LinkButton from '@/components/LinkButton';
import SiteImage from '@/components/SiteImage';
import TrainingExplorer from '@/components/TrainingExplorer';
import ClosingPanel from '@/components/ClosingPanel';
import { gallery, practices, retreats, reviews, teachers } from '@/data/site';

export default function Home() {
  return (
    <main id="main-content">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <div>
            <h1 id="home-title">Yoga teacher training in Bali</h1>
            <p>Traditional teachings, practical skills and a supportive community in the natural surroundings of Bali.</p>
            <div className="button-row">
              <LinkButton href="/teacher-training">Explore training</LinkButton>
              <LinkButton href="/apply" variant="outline">Apply now</LinkButton>
            </div>
          </div>
          <div className="hero-course-note">
            <span>100, 200 and 300 hour courses</span>
            <span>Residential with meals</span>
          </div>
        </div>
        <HeroCrossfade />
      </section>

      <section className="home-section home-about">
        <div className="container home-about-inner">
          <div className="section-heading split-heading" data-reveal>
            <h2>A traditional school. A supportive community.</h2>
            <div>
              <p>Bali Yogshala combines classical yoga with practical learning, experienced teachers and an environment made for growth.</p>
              <LinkButton href="/about" variant="text">About Bali Yogshala</LinkButton>
            </div>
          </div>
          <div className="about-photo-row" data-reveal>
            {['about-1', 'about-2', 'about-3'].map((image, index) => (
              <div className={`about-photo about-photo-${index + 1}`} key={image}>
                <SiteImage name={image} alt="Students and teachers at Bali Yogshala" sizes="(max-width: 700px) 100vw, 33vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-training on-dark">
        <div className="container">
          <div className="section-heading compact-heading" data-reveal>
            <h2>Find your teacher training course</h2>
            <p>Start with the foundations, prepare to teach, or continue into advanced study.</p>
          </div>
          <TrainingExplorer />
        </div>
      </section>

      <section className="home-section home-practice">
        <div className="container practice-layout">
          <div className="practice-images" data-reveal>
            {practices.slice(0, 4).map((practice) => (
              <SiteImage key={practice.image} name={practice.image} alt={practice.name} sizes="(max-width: 700px) 50vw, 25vw" />
            ))}
          </div>
          <div className="practice-copy" data-reveal>
            <h2>Learn the complete practice</h2>
            <p>Physical practice meets philosophy, anatomy, breathwork and the skills to guide others.</p>
            <ul className="practice-list">
              {practices.map((practice) => <li key={practice.name}>{practice.name}</li>)}
            </ul>
            <LinkButton href="/teacher-training" variant="outline">Explore the curriculum</LinkButton>
          </div>
        </div>
      </section>

      <section className="home-section home-teachers">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Learn with experienced yoga teachers</h2>
            <p>Personal guidance across traditional practice, philosophy, breathwork and teaching methodology.</p>
          </div>
          <div className="teacher-row" data-reveal>
            {teachers.map((teacher) => (
              <article className="teacher-card" key={teacher.name}>
                <SiteImage name={teacher.image} alt={teacher.name} sizes="(max-width: 700px) 100vw, 33vw" position="center top" />
                <div>
                  <h3>{teacher.name}</h3>
                  <p>{teacher.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-retreats">
        <div className="retreat-home-heading container" data-reveal>
          <h2>Yoga retreats in Bali</h2>
          <p>No experience required. Choose five days or a full week of practice, rest and exploration.</p>
        </div>
        <div className="retreat-home-grid">
          {retreats.map((retreat) => (
            <article key={retreat.id} data-reveal>
              <SiteImage name={retreat.image} alt={retreat.title} sizes="(max-width: 700px) 100vw, 50vw" />
              <div>
                <h3>{retreat.title}</h3>
                <p>{retreat.summary}</p>
                <LinkButton href="/retreats" variant="text">Explore this retreat</LinkButton>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-food on-dark" id="food-and-stay">
        <div className="food-copy" data-reveal>
          <h2>Nourishing food. Comfortable stay.</h2>
          <p>Fresh vegetarian meals and peaceful accommodation support your practice, recovery and time with the community.</p>
          <ul className="check-list">
            <li>Three vegetarian meals a day</li>
            <li>Shared and private rooms</li>
            <li>Attached washrooms</li>
          </ul>
          <LinkButton href="/about#food-and-stay" variant="light">Food and accommodation</LinkButton>
        </div>
        <div className="food-images" data-reveal>
          <SiteImage name="food-1" alt="Fresh vegetarian food at Bali Yogshala" sizes="(max-width: 700px) 50vw, 25vw" />
          <SiteImage name="stay-1" alt="Student accommodation at Bali Yogshala" sizes="(max-width: 700px) 50vw, 25vw" />
        </div>
      </section>

      <section className="home-section home-gallery">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h2>Life at Bali Yogshala</h2>
            <div>
              <p>Practice, learning and shared moments from the school community.</p>
              <LinkButton href="/gallery" variant="text">View the gallery</LinkButton>
            </div>
          </div>
          <div className="home-gallery-grid" data-reveal>
            {gallery.slice(0, 6).map((item) => (
              <SiteImage key={item.image} name={item.image} alt={item.alt} sizes="(max-width: 700px) 50vw, 33vw" />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-reviews">
        <div className="container">
          <div className="section-heading compact-heading" data-reveal>
            <h2>Student experiences</h2>
            <p>Reflections from students who practised and learned with Bali Yogshala.</p>
          </div>
          <div className="review-grid" data-reveal>
            {reviews.map((review) => (
              <blockquote key={review.name}>
                <p>“{review.quote}”</p>
                <p className="review-name">{review.name}</p>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <ClosingPanel title="Take the next step in your practice" image="gallery-8" />
    </main>
  );
}
