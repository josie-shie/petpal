'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './BottomNav.module.scss';

type Variant = 'dark' | 'light';

const TABS = [
  {
    id: 'pets',
    href: '/pets',
    label: 'My Pets',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="8.5" cy="6" r="2.5" />
        <circle cx="15.5" cy="6" r="2.5" />
        <circle cx="4.5" cy="11" r="2" />
        <circle cx="19.5" cy="11" r="2" />
        <ellipse cx="12" cy="17" rx="6" ry="4.5" />
      </svg>
    ),
  },
  {
    id: 'records',
    href: '/records',
    label: 'Medical Records',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9 1a1 1 0 0 0-1 1H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-2a1 1 0 0 0-2 0H9a1 1 0 0 0-1-1zm0 3h6V3H9v1zm-3 1h1v.5A1.5 1.5 0 0 0 8.5 7h7A1.5 1.5 0 0 0 17 5.5V5h1v14H6V5zm2.5 5.5a.75.75 0 0 0 0 1.5H14a.75.75 0 0 0 0-1.5H8.5zm0 3a.75.75 0 0 0 0 1.5H14a.75.75 0 0 0 0-1.5H8.5zm0 3a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5H8.5z"
        />
      </svg>
    ),
  },
  {
    id: 'qrcode',
    href: '/qrcode',
    label: 'QR Code',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {/* Three corner finder patterns (hollow squares) */}
        <path
          fillRule="evenodd"
          d="M2 2h9v9H2V2zm2 2h5v5H4V4zm9-2h9v9h-9V2zm2 2h5v5h-5V4zM2 13h9v9H2v-9zm2 2h5v5H4v-5z"
        />
        {/* Bottom-right data dots */}
        <rect x="13" y="13" width="3.5" height="3.5" rx="0.4" />
        <rect x="17.5" y="13" width="3.5" height="3.5" rx="0.4" />
        <rect x="13" y="17.5" width="3.5" height="3.5" rx="0.4" />
        <rect x="17.5" y="17.5" width="3.5" height="3.5" rx="0.4" />
      </svg>
    ),
  },
  {
    id: 'reminders',
    href: '/reminders',
    label: 'Reminders',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm4.47 6.53a1 1 0 0 0-1.42-1.42L11 11.17 8.95 9.11a1 1 0 0 0-1.42 1.42l2.76 2.76a1 1 0 0 0 1.42 0l4.76-4.76z"
        />
      </svg>
    ),
  },
  {
    id: 'profile',
    href: '/profile',
    label: 'Profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a5 5 0 1 1 0 10A5 5 0 0 1 12 2zm0 12c5.33 0 9 2.24 9 4.5V20H3v-1.5C3 16.24 6.67 14 12 14z" />
      </svg>
    ),
  },
];

interface BottomNavProps {
  variant?: Variant;
}

export default function BottomNav({ variant = 'dark' }: BottomNavProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/pets') return pathname === '/' || pathname.startsWith('/pets');
    return pathname.startsWith(href);
  };

  return (
    <nav
      className={`${styles.nav} ${styles[variant]}`}
      aria-label="Main navigation"
    >
      {TABS.map((tab) => (
        <Link
          key={tab.id}
          href={tab.href}
          aria-label={tab.label}
          aria-current={isActive(tab.href) ? 'page' : undefined}
          className={`${styles.tab} ${isActive(tab.href) ? styles.active : ''}`}
        >
          {tab.icon}
        </Link>
      ))}
    </nav>
  );
}
