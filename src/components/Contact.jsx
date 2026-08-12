import { motion } from 'framer-motion';
import { BUSINESS } from '../data/business';
import { ClockIcon, PhoneIcon, PinIcon, StarIcon } from './icons';
import { fadeUp, stagger, viewport } from '../lib/motion';
import styles from './Contact.module.css';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Rishikesh%20Yog%20Studio%2C%20Tilak%20Road%2C%20Rishikesh%2C%20Uttarakhand%20249201';

export default function Contact() {
  return (
    <section id="visit" className={styles.contact}>
      <div className="container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={styles.head}
        >
          <p className="eyebrow">Visit</p>
          <h2 className="section-title">Come find the studio</h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.ul variants={fadeUp} className={styles.info}>
            <li className={styles.infoRow}>
              <PinIcon className={styles.icon} />
              <div>
                <strong>Address</strong>
                <span>{BUSINESS.address}</span>
              </div>
            </li>
            <li className={styles.infoRow}>
              <PhoneIcon className={styles.icon} />
              <div>
                <strong>Phone</strong>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </div>
            </li>
            <li className={styles.infoRow}>
              <ClockIcon className={styles.icon} />
              <div>
                <strong>Hours</strong>
                <span>{BUSINESS.hours}</span>
              </div>
            </li>
            <li className={styles.infoRow}>
              <StarIcon className={`${styles.icon} ${styles.starIcon}`} />
              <div>
                <strong>Rating</strong>
                <span>
                  <span className={styles.stars} aria-hidden="true">★★★★★</span>{' '}
                  {BUSINESS.rating} — {BUSINESS.reviewCount} Google reviews
                </span>
              </div>
            </li>
          </motion.ul>

          <motion.div variants={fadeUp} className={styles.mapPanel}>
            <PinIcon className={styles.mapPin} />
            <p className={styles.mapTitle}>{BUSINESS.name}</p>
            <p className={styles.mapSub}>{BUSINESS.addressShort}</p>
            {/* TODO: replace this placeholder with an embedded map once the
                client provides a Google Maps API key. Until then, link out. */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className={styles.mapLink}
            >
              Open in Google Maps →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
