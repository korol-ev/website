/**
 * Renders the "Our impact in every charge" section with environmental and social impact columns.
 */
export function ImpactSection({ impact }) {
  if (!impact) return null;

  return (
    <section className="section section--band" id="impact">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">{impact.eyebrow}</span>
            <h2>{impact.title}</h2>
          </div>
        </div>

        <div className="impact-grid">
          {impact.items.map((item) => {
            const points = item.text
              .split('.')
              .map((s) => s.trim())
              .filter(Boolean);

            return (
              <article className="impact-card reveal" key={item.title}>
                <span className="eyebrow">{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <ul className="impact-list">
                  {points.map((point) => (
                    <li key={point}>{point}.</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
