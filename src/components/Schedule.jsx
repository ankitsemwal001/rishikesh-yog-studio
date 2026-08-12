import { motion, useReducedMotion } from 'framer-motion';
import { BUSINESS } from '../data/business';
import { fadeUp, viewport } from '../lib/motion';
import styles from './Schedule.module.css';

// The day drawn as a semicircle: 0:00 on the left, 24:00 on the right,
// noon at the top. The open window (8:30 AM – 6:30 PM) is one arc segment.
const CX = 300;
const CY = 280;
const R = 220;
const OPEN = { start: 8.5 / 24, end: 18.5 / 24 };

const arcPoint = (f) => {
  const t = Math.PI * (1 - f);
  return { x: CX + R * Math.cos(t), y: CY - R * Math.sin(t) };
};

const arcSegment = (f1, f2) => {
  const a = arcPoint(f1);
  const b = arcPoint(f2);
  const largeArc = f2 - f1 > 0.5 ? 1 : 0;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${R} ${R} 0 ${largeArc} 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};

const TICKS = [
  { f: 8.5 / 24, label: '8:30a' },
  { f: 10 / 24, label: '10a' },
  { f: 12 / 24, label: '12p' },
  { f: 14 / 24, label: '2p' },
  { f: 16 / 24, label: '4p' },
  { f: 18.5 / 24, label: '6:30p' },
];

export default function Schedule() {
  const reduceMotion = useReducedMotion();
  const openProps = reduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
    : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 } };

  return (
    <section id="schedule" className={styles.schedule}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={styles.copy}
        >
          <p className="eyebrow">Schedule</p>
          <h2 className="section-title">One studio. One long window. Every day.</h2>
          <p>
            No fixed class times to chase and no bookings to juggle — the studio runs a
            single daily window from 8:30 AM to 6:30 PM. Walk up when it suits you,
            practise, and come back tomorrow.
          </p>
          <ul className={styles.facts}>
            <li>{BUSINESS.days} — open every day</li>
            <li>{BUSINESS.hoursShort}</li>
            <li>Walk-up — no reservation needed</li>
          </ul>
          <a href={BUSINESS.phoneHref} className={`btn btn-dark ${styles.btn}`}>
            Call to check today’s plan
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={styles.arcWrap}
        >
          <svg
            viewBox="0 0 600 320"
            className={styles.arc}
            role="img"
            aria-label="The studio is open daily from 8:30 AM to 6:30 PM"
          >
            <path d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`} className={styles.track} />
            <motion.path
              d={arcSegment(OPEN.start, OPEN.end)}
              className={styles.open}
              {...openProps}
              viewport={viewport}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
            {TICKS.map(({ f, label }) => {
              const p = arcPoint(f);
              return (
                <g key={label}>
                  <circle cx={p.x} cy={p.y} r="4.5" className={styles.dot} />
                  <text x={p.x} y={p.y + 26} textAnchor="middle" className={styles.tickLabel}>
                    {label}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className={styles.arcMeta}>
            <span>OPEN 8:30 AM</span>
            <span>MON–SUN · DAILY</span>
            <span>CLOSE 6:30 PM</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
