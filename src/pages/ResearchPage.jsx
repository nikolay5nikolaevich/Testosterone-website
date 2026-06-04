import { researchEntries } from '../data/siteContent';

export default function ResearchPage() {
  return (
    <div className="page-stack">
      <section className="page-intro" data-reveal>
        <p className="eyebrow">Материалы</p>
        <h1>Исследования и наблюдения</h1>
        <p className="page-copy">
          Ниже собраны четыре темы, которые чаще всего всплывают в разговорах о тестостероне:
          сон, витамин D, цинк и коммерческие бустеры. Формулировки здесь намеренно осторожные.
        </p>
      </section>

      <section className="research-grid" data-reveal>
        {researchEntries.map((entry) => (
          <article className="research-card" data-testid="research-card" key={entry.id}>
            <div className="research-card__top">
              <p className="card-tag">{entry.category}</p>
              <p className="verdict">{entry.verdict}</p>
            </div>

            <h2>{entry.title}</h2>

            <div className="research-copy">
              <p>
                <strong>Что видно по данным:</strong> {entry.takeaway}
              </p>
              <p>
                <strong>Почему нужна осторожность:</strong> {entry.limits}
              </p>
            </div>

            <div className="source-block">
              <p className="source-block__title">Источники</p>
              <ul className="source-list">
                {entry.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} rel="noreferrer" target="_blank">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
