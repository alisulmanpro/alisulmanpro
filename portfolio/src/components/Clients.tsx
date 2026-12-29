import { motion } from 'framer-motion';
import { clientWork } from '../data';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';

const ease = [0.2, 0.8, 0.2, 1] as const;

export function Clients() {
  return (
    <section id="clients" className="wrap section">
      <Reveal className="section-head">
        <div>
          <div className="eyebrow">Client work</div>
          <h2 className="h2">
            <SplitText text="Sites I’ve" /> <em><SplitText text="built." delay={0.25} /></em>
          </h2>
        </div>
      </Reveal>
      <div className="clients">
        {clientWork.map((c, i) => (
          <motion.a
            key={c.url}
            className="client"
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease }}
          >
            <span className="client-name">{c.name}</span>
            <span className="client-kind">{c.kind}</span>
            <span className="client-url">{c.url.replace('https://', '')} ↗</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
