import Wave from './Wave';

// Перший екран внутрішньої сторінки: надзаголовок, заголовок, опис і (за бажанням) фото.
export default function PageHero({ eyebrow, title, text, img, imgPosition = '50% 60%', children }) {
  return (
    <section className="page-hero">
      <div className="container split page-hero__inner">
        <div className="page-hero__text">
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="h1">{title}</h1>
          {text && <p className="lead">{text}</p>}
          {children}
        </div>
        {img && (
          <div className="page-hero__img">
            <img src={img} alt="" style={{ objectPosition: imgPosition }} />
          </div>
        )}
      </div>
      <Wave />
    </section>
  );
}
