import { certificates } from '../data';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';

export function Certificates() {
  return (
    <section id="certificates" className="wrap section">
      <Reveal className="section-head">
        <div>
          <div className="eyebrow">Certificates</div>
          <h2 className="h2">
            <SplitText text="Always" /> <em><SplitText text="learning." delay={0.25} /></em>
          </h2>
        </div>
      </Reveal>
      <ul className="certs">
        {certificates.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.06} y={20}>
            <li>
              <span>{c.name}</span>
              <span className="mono">{c.by}</span>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
