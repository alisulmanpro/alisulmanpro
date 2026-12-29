import { motion } from 'framer-motion';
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
          <motion.li
            key={c.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.8, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span>{c.name}</span>
            <span className="mono">{c.by}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
