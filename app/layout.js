import { Noto_Serif } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Motion from '@/components/Motion';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-serif',
});

export const metadata = {
  title: {
    default: 'Bali Yogshala | Yoga Teacher Training in Bali',
    template: '%s | Bali Yogshala',
  },
  description: 'Traditional yoga teacher training and residential yoga retreats in Bali with experienced teachers, accommodation and vegetarian meals.',
  icons: {
    icon: '/images/bali-yogshala-logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={notoSerif.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Motion />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
