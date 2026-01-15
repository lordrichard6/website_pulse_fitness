import Link from 'next/link';
import styles from './Header.module.css';
import { Activity } from 'lucide-react';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logo}>
                    <Activity size={32} className={styles.icon} />
                    <span>PULSE</span>
                </Link>

                <nav className={styles.nav}>
                    <Link href="#classes" className={styles.link}>Classes</Link>
                    <Link href="#schedule" className={styles.link}>Schedule</Link>
                    <Link href="#trainers" className={styles.link}>Trainers</Link>
                    <Link href="#membership" className={styles.link}>Membership</Link>
                </nav>

                <Link href="#join" className="btn btn-primary">
                    Free Pass
                </Link>
            </div>
        </header>
    );
}
