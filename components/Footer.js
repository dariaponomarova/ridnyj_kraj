import Link from 'next/link';
import LogoMark from './Logo';
import { placeLink, site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__cols">
          <div className="footer__about">
            <div className="footer__brand"><LogoMark size={44} />Рідний край</div>
            <p className="footer__text">
              Сайт-візитка про Грубну, Дністровський район і дорогу до Чернівців. Тут зібрані пам'ятки, традиції, люди й маршрути нашого краю.
            </p>
          </div>

          <div className="footer__col">
            <div className="footer__title">Розділи</div>
            <Link href="/pro-krai/">Про край</Link>
            <Link href="/pamyatky/">Пам&apos;ятки</Link>
            <Link href="/kultura/">Культура</Link>
            <Link href="/lyudy/">Люди</Link>
            <Link href="/marshruty/">Маршрути</Link>
          </div>

          <div className="footer__col">
            <div className="footer__title">Місця</div>
            <Link href={placeLink('Грубна')}>Грубна</Link>
            <Link href={placeLink('Сокирянщина')}>Сокирянщина</Link>
            <Link href={placeLink('Дністер і Хотин')}>Хотин</Link>
            <Link href={placeLink('Чернівці')}>Чернівці</Link>
          </div>

          <div className="footer__col footer__col--wide">
            <div className="footer__title">Зв&apos;язок</div>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneLink}>{site.phone}</a>
            <Link href="/kontakty/" className="footer__accent">Надіслати історію</Link>
          </div>
        </div>

        <div className="footer__copy">© 2026 Рідний край.</div>
      </div>
    </footer>
  );
}
