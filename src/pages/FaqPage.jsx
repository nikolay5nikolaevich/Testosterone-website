import { faqItems } from '../data/siteContent';

export default function FaqPage() {
  return (
    <div className="page-stack">
      <section className="page-intro" data-reveal>
        <p className="eyebrow">FAQ</p>
        <h1>Частые вопросы</h1>
        <p className="page-copy">
          Вокруг мужского здоровья и БАДов много прямолинейных обещаний. Здесь собраны более
          спокойные ответы, чтобы не превращать любую тему в маркетинговую сказку.
        </p>
      </section>

      <section className="faq-list" data-reveal>
        {faqItems.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>

      <section className="disclaimer-card" data-reveal>
        <p className="eyebrow">Важно</p>
        <h2>Этот сайт не заменяет консультацию врача</h2>
        <p>
          Материалы сайта носят информационный характер и не заменяют консультацию врача. Если
          есть устойчивые жалобы, выраженные симптомы или уже назначенные препараты, интерпретировать
          ситуацию лучше вместе со специалистом.
        </p>
      </section>
    </div>
  );
}
