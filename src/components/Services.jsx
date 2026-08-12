import { motion } from 'framer-motion';
import { SERVICES } from '../data/business';
import { fadeUp, stagger, viewport } from '../lib/motion';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="classes" className={styles.services}>
      <div className="container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={styles.head}
        >
          <p className="eyebrow">Classes</p>
          <h2 className="section-title">Six ways to step onto the mat</h2>
          {/* TODO: draft list — client to confirm final class names & pricing */}
          <p className={styles.note}>// draft list — names &amp; pricing to be confirmed by the studio</p>
        </motion.div>

        <motion.ol
          className={styles.list}
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {SERVICES.map((s, i) => (
            <motion.li key={s.name} variants={fadeUp} className={styles.row}>
              <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
              <div className={styles.body}>
                <div className={styles.rowTop}>
                  <h3 className={styles.name}>{s.name}</h3>
                  <span className={styles.tag}>{s.tag}</span>
                </div>
                <p className={styles.desc}>{s.description}</p>
              </div>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
