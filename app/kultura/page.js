import PageHero from '@/components/PageHero';
import TraditionsGrid from '@/components/TraditionsGrid';
import styles from './page.module.css';

export const metadata = { title: 'Культура' };

const dishes = [
  { name: "Тушковане м'ясо", note: 'з квашеними огірками, традиційна страва Грубни', img: '/img/stewed-meat.jpg' },
  { name: 'Борщ', note: 'найважливіша страва, у піст — пісний', img: '/img/borscht.jpg' },
  { name: 'Голубці, квасоля, картопля з грибами', note: 'серед гастрономічних уподобань', img: '/img/holubtsi.jpg' },
  { name: 'Чай із «кубочєк»', note: 'з полуничним варенням, за спільним столом', img: '/img/tea-samovar.jpg' },
];

const words = [
  { word: 'Підрушник', meaning: 'Маленька подушечка для поклонів «в земь», зшита з клаптиків різнокольорових тканин. Сучасні набиті синтепоном, а колись — духмяними травами.' },
  { word: 'Лестівка', meaning: 'Різновид чоток для молитви у старообрядців. Схожа на гнучку драбину і символізує сходження із землі на Небо.' },
  { word: 'Кічка', meaning: 'Головний убір молодиці: тулія у вигляді обруча, що розширювалася догори, спереду прикрашена бісером і бахромою.' },
];

const placeNames = [
  { label: 'Урочища', value: "Стара Грубна, Сто п'ять, Готар" },
  { label: 'Частини села', value: 'Прагон, Гога, Штубєй, Магала' },
  { label: 'Криниця', value: 'Паіскіна криниця' },
];

export default function KulturaPage() {
  return (
    <>
      <PageHero
        eyebrow="Культура"
        title="Культура і традиції"
        text="Маланка й храмові свята, липованський уклад, коболчинська кераміка, вишивка, весілля, сади та пісні рідного краю."
        img="/img/car-hill.jpg"
        imgPosition="40% 65%"
      />

      <section className="section section--white after-hero">
        <div className="container stack">
          <div className="section-head">
            <div className="eyebrow">Традиції</div>
            <h2 className="h2">Що береже край</h2>
          </div>
          <TraditionsGrid />
        </div>
      </section>

      <section className="section section--sand reveal">
        <div className={`container ${styles.kitchen}`}>
          <div className={styles.kitchenText}>
            <div className="eyebrow">Кухня</div>
            <h2 className="h2">За столом у Грубній</h2>
            <p className="body-text">
              Липованська кухня формувалася під впливом релігійних звичаїв, землеробства, садівництва та кулінарних традицій сусідніх народів. Важливе місце в ній посідають овочі, бобові, гриби, фрукти та борошняні вироби.
            </p>
          </div>
          <div className={styles.dishes}>
            {dishes.map((d) => (
              <div key={d.name} className={styles.dish}>
                <img src={d.img} alt={d.name} loading="lazy" />
                <div className={styles.dishText}>
                  <h3>{d.name}</h3>
                  <p>{d.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white reveal">
        <div className="container stack">
          <div className="section-head">
            <div className="eyebrow">Словничок говірки</div>
            <h2 className="h2">Як говорять у Грубній</h2>
          </div>

          <div className={styles.words}>
            {words.map((w) => (
              <div key={w.word} className={styles.wordCard}>
                <div className={`hand ${styles.word}`}>{w.word}</div>
                <p>{w.meaning}</p>
              </div>
            ))}
          </div>

          <div className={styles.pair}>
            <div className={styles.names}>
              <h3>Назви довкола села</h3>
              {placeNames.map((p) => (
                <div key={p.label} className={styles.nameRow}>
                  <span className={styles.nameLabel}>{p.label}</span>
                  <span className={styles.nameValue}>{p.value}</span>
                </div>
              ))}
            </div>
            <div className={styles.sayings}>
              <h3>Приказки</h3>
              <div className={styles.saying}>«Кляп морді!»</div>
              <div className={styles.saying}>«Ні носа, ні рила, ні діда Кирила!»</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
