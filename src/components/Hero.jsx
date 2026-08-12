import { motion } from 'framer-motion';
import { BUSINESS, TESTIMONIALS } from '../data/business';
import { StarIcon } from './icons';
import styles from './Hero.module.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <motion.div
        className={`container ${styles.inner}`}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <div className={styles.content}>
          <motion.p className={styles.eyebrow} variants={item}>
            Walk-up studio · daytime only · all levels
          </motion.p>

          <h1 className={styles.title}>
            <motion.span className={styles.line} variants={item}>
              Drop in. <em>Breathe.</em>
            </motion.span>
            <motion.span className={styles.line} variants={item}>
              Move your <em>body</em>,
            </motion.span>
            <motion.span className={styles.line} variants={item}>
              steady your <em>mind</em>.
            </motion.span>
          </h1>

          <motion.p className={styles.sub} variants={item}>
            Daily hatha, body-opening and meditation with Acharya Sandeep ji — a small,
            personal studio on the third floor above Tilak Road. Open every day,
            8:30 AM – 6:30 PM.
          </motion.p>

          <motion.div className={styles.ctas} variants={item}>
            <a href={BUSINESS.phoneHref} className="btn btn-primary">
              Reserve your spot
            </a>
            <a href="#classes" className="btn btn-ghost">
              See the classes
            </a>
          </motion.div>
        </div>

        <motion.div className={styles.statWrap} variants={item}>
          <motion.div
            className={styles.statCard}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className={styles.statRating}>
              <span className={styles.statBig}>4.8</span>
              <StarIcon className={styles.statStar} width="20" height="20" />
              <span className={styles.statCount}>
                {BUSINESS.reviewCount} Google reviews
              </span>
            </div>
            <p className={styles.statQuote}>“{TESTIMONIALS[2].text}”</p>
            <p className={styles.statAttr}>— Google review</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
