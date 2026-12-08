import PageHero from '@/components/PageHero';
import styles from './page.module.css';

export const metadata = { title: 'Про край' };

const history = [
  { year: 'Кінець XVII – поч. XVIII ст.', text: 'На території сучасної Сокирянщини оселяються старообрядці.' },
  { year: 'Початок XVIII ст.', text: 'Перше поселення в урочищі Стара Грубна, ближче до Гримаківців.' },
  { year: '1730–1740', text: 'Приходять старообрядці з чернігівських посадів та одновірці з Подільської губернії.' },
  { year: '1748', text: 'Починають зводити з глини й дерева першу церкву на найвищому місці села.' },
  { year: 'Бл. 1750', text: "Церкву освячено в ім'я Покрова Божої Матері." },
  { year: '1771', text: 'Перша документальна згадка про поселення старовірів із назвою Грубна.' },
  { year: '1805', text: 'Збудовано нову церкву, теж освячену на честь Пресвятої Богородиці.' },
  { year: '1927', text: 'Розпочинається будівництво румунської школи.' },
  { year: '2016', text: 'У ліцеї починають збирати експонати для історико-етнографічного музею.' },
  { year: 'Листопад 2025', text: 'Відкрито Алею Слави полеглим захисникам.' },
];

const numbers = [
  { value: '1771', label: 'перша документальна згадка про Грубну' },
  { value: '1805', label: 'збудовано нинішню церкву Покрови' },
  { value: '2016', label: 'почали збирати експонати для шкільного музею' },
];

export default function ProKraiPage() {
  return (
    <>
      <PageHero
        eyebrow="Про край"
        title="Грубна: село старообрядців над Дністром"
        text="Село Грубна належить до Сокирянської громади Дністровського району Чернівецької області. Воно розташоване неподалік від Сокирян, молдовського кордону й берегів Дністра. Тут поєдналися бессарабська, буковинська та молдовська традиції."
        img="/img/dnister-bend.jpg"
        imgPosition="50% 75%"
      />

      <section className="section section--white after-hero">
        <div className={`container ${styles.columns}`}>
          <div className={styles.story}>
            <div className="eyebrow">Звідки назва</div>
            <h2 className="h2">Чому Грубна</h2>
            <p className="body-text">
              Переказують, що жителів старообрядницької общини вважали грубими через замкнутість, закритість від суспільства, намагання триматися купи та певний аскетизм. Напевно, тому й називається село Грубною. За спостереженнями сучасників, старообрядці були дуже щирі й завжди готові прийти на допомогу, але лише їхнім одновірцям. А за іншою версією село заснував Грубнов, і від його прізвища, можливо, походить назва.
            </p>

            <div className={`eyebrow ${styles.gapTop}`}>Як заселялося село</div>
            <h2 className="h2">Від Старої Грубни до нової</h2>
            <p className="body-text">
              Наприкінці XVII – на початку XVIII століття на території сучасної Сокирянщини почали оселятися старообрядці.
            </p>
            <p className="body-text">
              Грубна не належить до місць первісного заселення старовірами. Письмові джерела початку ХІХ століття і місцеві перекази свідчать, що село починалося зі «Старої Грубни», ближче до Гримаківців. Старе село зникло, а на його місці виникло нове, взявши назву того, на землях якого розмістилося.
            </p>
            <p className="body-text">
              Орієнтовно в 1730–1740 роках тут оселилися старообрядці з чернігівських посадів і одновірці з Подільської губернії. Пізніше до них приєдналися вихідці з деяких інших губерній.
            </p>
            <figure className={styles.photo}>
              <img src="/img/old-believers.jpg" alt="Старообрядці біля дерев'яної хати, старе фото" />
              <figcaption>Старообрядці. Архівне фото</figcaption>
            </figure>
          </div>

          <aside className={styles.historyCard}>
            <div className="eyebrow">Історія</div>
            <h2 className={styles.historyTitle}>Історія Грубної</h2>
            <ol className="timeline">
              {history.map((e) => (
                <li key={e.year}>
                  <div className="timeline__year">{e.year}</div>
                  <div className="timeline__text">{e.text}</div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="section section--sand reveal">
        <div className="container stack">
          <div className={`split ${styles.feast}`}>
            <div className={styles.feastText}>
              <div className="eyebrow">Храмове свято</div>
              <div className={`hand ${styles.date}`}>14 жовтня</div>
              <p className="body-text">
                14 жовтня в Грубній храмове свято. У цей день люди традиційно збираються на сільському стадіоні, щоб подивитися концерт, підготовлений місцевими аматорами, попити чаю із самовара, узяти участь у ярмарку, задонатити.
              </p>
            </div>
            <img src="/img/feast-concert.jpg" alt="Храмове свято на сільському стадіоні" className={styles.feastImg} />
          </div>

          <div className={styles.numbers}>
            {numbers.map((n) => (
              <div key={n.value} className={styles.number}>
                <div className={styles.numberValue}>{n.value}</div>
                <div className={styles.numberLabel}>{n.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
