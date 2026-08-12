import { motion } from 'framer-motion';
import { BUSINESS, TEACHER } from '../data/business';
import Img from './Img';
import { fadeUp, stagger, viewport } from '../lib/motion';
import styles from './About.module.css';

const stats = [
  { value: `${BUSINESS.rating}★`, label: 'Google rating' },
  { value: `${BUSINESS.reviewCount}`, label: 'Google reviews' },
  { value: '7', label: 'days a week · 8:30–18:30' },
];

export default function About() {
  return (
    <section id="teacher" className={styles.about}>
      <div className="container">
        <motion.div
          className={styles.grid}
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.figure variants={fadeUp} className={styles.portrait}>
            <Img src={TEACHER.photo.src} alt={TEACHER.photo.alt} />
            <figcaption className={styles.caption}>
              {TEACHER.name} ({TEACHER.namePlain}) — lead teacher
            </figcaption>
          </motion.figure>

          <div className={styles.copy}>
            <motion.p className="eyebrow" variants={fadeUp}>
              The teacher
            </motion.p>
            <motion.h2 className="section-title" variants={fadeUp}>
              {TEACHER.name}{' '}
              <span className={styles.accent}>({TEACHER.namePlain})</span>
            </motion.h2>
            <motion.p variants={fadeUp}>
              Students describe Sandeep ji as professional, a strong communicator,
              cooperative and experienced — and they keep coming back for his
              body-opening and alignment classes, which reviewers call some of the
              best they’ve taken in the city.
            </motion.p>
            <motion.p variants={fadeUp}>
              {BUSINESS.name} is a small, personal, drop-in studio — not a residential
              ashram and not a teacher-training centre. There’s no accommodation and no
              30-day commitment: you walk up to the third floor of Tiwari Complex on
              Tilak Road, practise for the day, and come back whenever you like.
            </motion.p>
            <motion.p variants={fadeUp}>
              Every class is breath-led and unhurried. Whether it’s your first class
              ever or your thousandth, the door is open daily from {BUSINESS.hoursShort}.
            </motion.p>
          </div>
        </motion.div>

        <motion.ul
          className={styles.stats}
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {stats.map((s) => (
            <motion.li key={s.label} variants={fadeUp} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
