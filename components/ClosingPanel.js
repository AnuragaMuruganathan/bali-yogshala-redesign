import SiteImage from './SiteImage';
import LinkButton from './LinkButton';

export default function ClosingPanel({
  title = 'Begin your yoga journey in Bali',
  text = 'Tell us which programme interests you and we will help with availability and next steps.',
  image = 'about-1',
}) {
  return (
    <section className="closing-panel fit-footer">
      <div className="closing-copy" data-reveal>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="button-row">
          <LinkButton href="/apply" variant="light">Apply now</LinkButton>
          <LinkButton href="/contact" variant="outline-light">Contact the school</LinkButton>
        </div>
      </div>
      <div className="closing-image">
        <SiteImage name={image} alt="The Bali Yogshala community" sizes="(max-width: 760px) 100vw, 44vw" />
      </div>
    </section>
  );
}
