import PageHero from '@/components/PageHero';
import SightsExplorer from '@/components/SightsExplorer';

export const metadata = { title: "Пам'ятки" };

export default function PamyatkyPage() {
  return (
    <>
      <PageHero
        eyebrow="Пам'ятки"
        title="Пам'ятки та визначні місця"
        text="Від сільської церкви в Грубній до австрійських фасадів Чернівців: 12 місць, які варто побачити. Оберіть місцевість."
      />
      <section className="section section--white after-hero">
        <div className="container stack">
          <SightsExplorer />
        </div>
      </section>
    </>
  );
}
