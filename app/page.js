import Link from 'next/link';
import FindForm from '@/components/FindForm';
import StoryForm from '@/components/StoryForm';
import Wave from '@/components/Wave';
import { ArrowIcon, MapIcon, PinIcon } from '@/components/Icons';
import { routes } from '@/data/routes';
import { site } from '@/data/site';
import styles from './home.module.css';

const featured = [
  { name: 'Церква Покрови', place: 'с. Грубна', img: '/img/church.jpg' },
  { name: 'Шкільний музей', place: 'Грубнянський ліцей', img: '/img/school-museum.jpg' },
  { name: 'Галицький печерний монастир', place: 'с. Галиця', img: '/img/monastery.jpg' },
];

const openSight = (name) => `/pamyatky/?vidkryty=${encodeURIComponent(name)}`;

export default function HomePage() {
  return (
    <>
      {/* Перший екран */}
      <section className={styles.hero}>
        <div className={`container split ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <div className="eyebrow">Грубна · Дністер · Чернівці</div>
            <h1 className={styles.heroTitle}>
              Відкрийте свою <span className={`hand ${styles.heroHand}`}>Буковину</span>
            </h1>
            <p className="lead">
              Грубна, село старообрядців над Дністром: церква з іконами, писаними золотом, шкільний музей, Алея Слави і печерний монастир у скелі неподалік.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/pamyatky/" className="btn btn--teal btn--lg">Що побачити</Link>
              <Link href="/marshruty/" className="btn btn--light btn--lg">Маршрути</Link>
            </div>
            <div className={`facts ${styles.heroFacts}`}>
              <div><div className="fact__value">1771</div><div className="fact__label">перша згадка про Грубну</div></div>
              <div><div className="fact__value">1805</div><div className="fact__label">збудовано церкву Покрови</div></div>
              <div><div className="fact__value">14 жовтня</div><div className="fact__label">храмове свято</div></div>
            </div>
          </div>

          <div className={styles.heroArt}>
            <div className={`float ${styles.circleBig}`}>
              <img src="/img/canyon-sunset.jpg" alt="Дністровський каньйон на заході сонця" />
            </div>
            <div className={`float--late ${styles.circleSmall}`}>
              <img src="/img/car-hill.jpg" alt="Авто на пагорбі в сутінках" style={{ objectPosition: '30% 70%' }} />
            </div>
            <div className={styles.badge}>
              <span className={styles.badgeIcon}><PinIcon color="#2C6E6A" /></span>
              <span>
                <strong>Дністровський каньйон</strong>
                <span>одне з «Семи чудес України»</span>
              </span>
            </div>
          </div>
        </div>
        <Wave height={120} />
      </section>

      {/* Найкраще з краю */}
      <section className="section section--white reveal" style={{ paddingTop: 24, paddingBottom: 80 }}>
        <div className="container stack">
          <div className={styles.headRow}>
            <div className={styles.headCol}>
              <div className="eyebrow">Знайдіть місце</div>
              <h2 className="h2">Найкраще з краю</h2>
            </div>
            <Link href="/pamyatky/" className={styles.allLink}>
              Усі пам&apos;ятки
              <span className={`round-btn ${styles.dark}`}><ArrowIcon color="#FFFFFF" /></span>
            </Link>
          </div>

          <FindForm />

          <div className={styles.featured}>
            {featured.map((s) => (
              <article key={s.name} className={styles.photoCard}>
                <img src={s.img} alt={s.name} />
                <div className={styles.photoCardBar}>
                  <div className={styles.photoCardText}>
                    <h3>{s.name}</h3>
                    <p>{s.place}</p>
                  </div>
                  <Link href={openSight(s.name)} aria-label={`Детальніше: ${s.name}`} className={`round-btn ${styles.teal}`}>
                    <ArrowIcon color="#FFFFFF" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.mapRow}>
            <div className={styles.mapNote}>
              <span className={styles.mapIcon}><MapIcon color="#2C6E6A" /></span>
              <p>Церква, шкільний музей і Алея Слави в Грубні, а ще печерний монастир, Дністровський каньйон і Хотинська фортеця довкола.</p>
            </div>
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn--teal">Відкрити мапу</a>
          </div>
        </div>
      </section>

      {/* Про край коротко */}
      <section className="section section--white reveal" style={{ paddingTop: 0 }}>
        <div className={`container split ${styles.about}`}>
          <div className={styles.aboutImg}>
            <img src="/img/dnister-bend.jpg" alt="Вигин Дністра в сутінках" />
          </div>
          <div className={styles.aboutText}>
            <div className="eyebrow">Про край</div>
            <h2 className="h2">Чому Грубна</h2>
            <p className="body-text">
              Село Грубна належить до Сокирянської громади Дністровського району Чернівецької області. Воно розташоване неподалік від Сокирян, молдовського кордону й берегів Дністра. Тут поєдналися бессарабська, буковинська та молдовська традиції.
            </p>
            <p className="body-text">
              Переказують, що жителів старообрядницької общини вважали грубими через замкнутість і певний аскетизм. Напевно, тому й називається село Грубною.
            </p>
            <Link href="/pro-krai/" className={`btn btn--dark ${styles.selfStart}`}>Більше про край</Link>
          </div>
        </div>
      </section>

      {/* Дністровський каньйон */}
      <section className={styles.band}>
        <img src="/img/canyon-sunset.jpg" alt="" className={styles.bandImg} />
        <div className={styles.bandShade} />
        <div className={`container ${styles.bandInner}`}>
          <div className={styles.bandText}>
            <div className={styles.bandEyebrow}>Дністровський каньйон</div>
            <h2 className={styles.bandTitle}>Музей природи просто неба</h2>
            <p>
              Близько 250 кілометрів скель, урвищ і гротів, де під водою, вітром і часом формувалися береги Дністра. Один із найбільших каньйонів Європи та одне з семи природних чудес України.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/marshruty/" className="btn btn--teal">Маршрути</Link>
              <Link href="/pamyatky/" className="btn btn--light">Пам&apos;ятки</Link>
            </div>
          </div>
          <div className={styles.glassFacts}>
            <div className={styles.glass}><div className={styles.glassValue}>≈250 км</div><div className={styles.glassLabel}>довжина каньйону</div></div>
            <div className={styles.glass}><div className={styles.glassValue}>4</div><div className={styles.glassLabel}>області вздовж Дністра</div></div>
          </div>
        </div>
      </section>

      {/* Маршрути */}
      <section className="section section--sand reveal">
        <div className="container stack">
          <div className={styles.headCol}>
            <div className="eyebrow">Маршрути</div>
            <h2 className="h2">Готові поїздки краєм</h2>
          </div>
          <div className={styles.routes}>
            {routes.map((r) => (
              <article key={r.id} className={styles.routeCard}>
                <div className={styles.routeTags}>
                  <span className="tag tag--lg">{r.time}</span>
                  <span className="tag tag--lg tag--sand">{r.how}</span>
                </div>
                <h3>{r.name}</h3>
                <p>{r.short}</p>
                <Link href={`/marshruty/#${r.id}`} className={`link-arrow ${styles.routeLink}`}>
                  Відкрити маршрут <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Форма */}
      <section className="section section--white reveal">
        <div className={`container ${styles.formWrap}`}>
          <h2 className={styles.formTitle}>Знаєте гарне місце чи стару історію?</h2>
          <p className={styles.formText}>Напишіть, і ми додамо її на сайт.</p>
          <StoryForm />
        </div>
      </section>
    </>
  );
}
