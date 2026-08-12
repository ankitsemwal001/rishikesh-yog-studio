import { motion } from 'framer-motion';
import { BUSINESS, TESTIMONIALS } from '../data/business';
import { fadeUp, stagger, viewport } from '../lib/motion';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section id="reviews" className={styles.reviews}>
      <div className="container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={styles.head}
        >
          <p className={styles.eyebrow}>Reviews</p>
          <h2 className={`section-title ${styles.title}`}>What students say</h2>
          <p className={styles.ratingLine}>★★★★★ {BUSINESS.rating} · {BUSINESS.reviewCount} Google reviews</p>
        </motion.div>

        <motion.ul
          className={styles.list}
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {TESTIMONIALS.map((t) => (
            <motion.li key={t.text} variants={fadeUp} className={styles.card}>
              <div className={styles.stars} aria-hidden="true">★★★★★</div>
              <blockquote className={styles.quote}>“{t.text}”</blockquote>
              <cite className={styles.attr}>— {t.attr}</cite>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
