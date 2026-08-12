import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS, NAV_LINKS } from '../data/business';
import { CloseIcon, MenuIcon } from './icons';
import styles from './Nav.module.css';

const LogoMark = () => (
  <svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true">
    <ellipse cx="20" cy="15" rx="5" ry="11" fill="var(--color-primary)" />
    <ellipse cx="20" cy="17" rx="5" ry="11" fill="var(--color-primary-dark)" transform="rotate(30 20 17)" />
    <ellipse cx="20" cy="17" rx="5" ry="11" fill="var(--color-primary-dark)" transform="rotate(-30 20 17)" />
  </svg>
);

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand}>
          <LogoMark />
          <span className={styles.wordmark}>
            Rishikesh <em>Yog</em> Studio
          </span>
        </a>

        <nav className={styles.links} aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href={BUSINESS.phoneHref} className={`btn btn-primary ${styles.cta}`}>
          Book a class
        </a>

        <button
          type="button"
          className={styles.burger}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <CloseIcon width="20" height="20" /> : <MenuIcon width="20" height="20" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            aria-label="Primary"
          >
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href={BUSINESS.phoneHref} className={`btn btn-primary ${styles.mobileCta}`} onClick={() => setOpen(false)}>
              Book a class
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
