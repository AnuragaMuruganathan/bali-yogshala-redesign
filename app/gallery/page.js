import SiteImage from '@/components/SiteImage';
import ClosingPanel from '@/components/ClosingPanel';
import { gallery } from '@/data/site';

export const metadata = {
  title: 'Gallery',
  description: 'Photographs of yoga practice, learning and community life at Bali Yogshala.',
};

export default function Gallery() {
  return (
    <main id="main-content">
      <section className="gallery-page inner-section">
        <div className="container">
          <div className="section-heading split-heading" data-reveal>
            <h1>Our yoga gallery</h1>
            <p>Moments from practice, teacher training and the Bali Yogshala community.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <div className="gallery-item" key={item.image} data-reveal>
                <SiteImage
                  name={item.image}
                  alt={item.alt}
                  sizes="(max-width: 700px) 100vw, 50vw"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ClosingPanel title="Become part of the community" image="about-3" />
    </main>
  );
}
