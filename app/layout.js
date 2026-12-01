import { asset } from '@/lib/basePath';
import './globals.css';
import '../styles/mobile.css';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { StoreProvider } from '@/components/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import BottomNav from '@/components/BottomNav';
import SearchSheet from '@/components/SearchSheet';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-jakarta', display: 'swap' });

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#ae171d' };

export const metadata = {
  title: { default: 'Elegance Foods — Wholesale ordering for shops', template: '%s · Elegance Foods' },
  description: 'Order Elegance curry powders, squashes and fruit jams by the box. Register your shop to start ordering.',
  icons: { icon: asset('/logo.png') },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <StoreProvider>
          <Header />
          <main id="main" className="site-main">{children}</main>
          <Footer />
          <BottomNav />
          <SearchSheet />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
