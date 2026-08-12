import { motion } from 'framer-motion';
import { BUSINESS } from '../data/business';
import { fadeUp, stagger, viewport } from '../lib/motion';
import styles from './CtaStrip.module.css';

export default function CtaStrip() {
  return (
    <section className={styles.strip}>
      <motion.div
        className={`container ${styles.inner}`}
        variants={stagger(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <motion.h2 className={styles.title} variants={fadeUp}>
          Your mat is waiting upstairs.
        </motion.h2>
        <motion.p className={styles.sub} variants={fadeUp}>
          No booking needed — just walk up. Not sure which class fits? Call and we’ll
          point you in the right direction.
        </motion.p>
        <motion.a
          href={BUSINESS.phoneHref}
          className={styles.phone}
          variants={fadeUp}
        >
          {BUSINESS.phoneDisplay}
        </motion.a>
        <motion.p className={styles.meta} variants={fadeUp}>
          {BUSINESS.days} · {BUSINESS.hoursShort}
        </motion.p>
      </motion.div>
    </section>
  );
}
