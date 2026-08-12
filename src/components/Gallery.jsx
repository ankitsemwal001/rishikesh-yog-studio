import { motion } from 'framer-motion';
import { GALLERY } from '../data/business';
import Img from './Img';
import { fadeUp, stagger, viewport } from '../lib/motion';
import styles from './Gallery.module.css';

export default function Gallery() {
  return (
    <section className={styles.gallery}>
      <div className="container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={styles.head}
        >
          <p className="eyebrow">Gallery</p>
          <h2 className="section-title">Inside the studio</h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {GALLERY.map((g) => (
            <motion.figure
              key={g.src}
              variants={fadeUp}
              className={`${styles.item} ${g.wide ? styles.wide : ''}`}
            >
              <Img src={g.src} alt={g.alt} />
              <figcaption className={styles.label}>{g.label}</figcaption>
              {/* TODO: replace with the client's real studio photos (src in src/data/business.js) */}
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
