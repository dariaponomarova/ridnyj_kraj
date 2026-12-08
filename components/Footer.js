import Link from 'next/link';
import LogoMark from './Logo';
import SubscribeForm from './SubscribeForm';
import { placeLink, site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__cols">
          <div className="footer__about">
            <div className="footer__brand"><LogoMark size={44} />Рідний край</div>
            <p className="footer__text">
              Сайт-візитка про Грубну, Дністровський район і дорогу до Чернівців. Підпишіться, щоб першими дізнаватися про нові маршрути.
            </p>
            <SubscribeForm />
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
            <span>{site.email}</span>
            <span>{site.phone}</span>
            <Link href="/kontakty/" className="footer__accent">Надіслати історію</Link>
          </div>
        </div>

        <div className="footer__copy">© 2026 Рідний край. Фото Дністра: {site.photoAuthor}</div>
      </div>
    </footer>
  );
}
