import { BUSINESS } from '../data/business';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.name}>{BUSINESS.name}</p>
        <p className={styles.address}>{BUSINESS.address}</p>
        <p className={styles.phone}>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
        </p>
        <p className={styles.meta}>{BUSINESS.days} · {BUSINESS.hoursShort}</p>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} {BUSINESS.name} · All rights reserved
        </p>
      </div>
    </footer>
  );
}
