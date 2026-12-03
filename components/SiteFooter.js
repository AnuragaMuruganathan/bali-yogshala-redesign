import Link from 'next/link';
import { site } from '@/data/site';

export default function SiteFooter() {
  return (
    <footer className="site-footer" data-footer>
      <div className="footer-primary container">
        <Link href="/" prefetch={false} className="footer-brand">Bali Yogshala</Link>
        <nav aria-label="Footer navigation" className="footer-nav">
          <Link href="/teacher-training" prefetch={false}>Training</Link>
          <Link href="/retreats" prefetch={false}>Retreats</Link>
          <Link href="/payment" prefetch={false}>Payment</Link>
          <Link href="/contact" prefetch={false}>Contact</Link>
          <Link href="/apply" prefetch={false}>Apply</Link>
        </nav>
        <a href={`mailto:${site.email}`} className="footer-email">{site.email}</a>
      </div>
      <div className="footer-base container">
        <span>© {new Date().getFullYear()} Bali Yogshala</span>
        <div className="footer-socials">
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a href={site.youtube} target="_blank" rel="noreferrer">YouTube</a>
        </div>
      </div>
    </footer>
  );
}
