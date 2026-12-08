import { Caveat, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin', 'cyrillic'],
  weight: ['600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Рідний край — Грубна та Буковина',
    template: '%s · Рідний край',
  },
  description:
    'Сайт-візитка про село Грубна, Сокирянщину, Дністровський каньйон і дорогу до Чернівців: пам\'ятки, культура, люди та маршрути.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${inter.variable} ${caveat.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
