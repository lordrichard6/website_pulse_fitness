import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.col}>
                        <span className={styles.logo}>PULSE</span>
                        <p className={styles.mission}>
                            Forging elite athletes through functional fitness and unwavering community support.
                        </p>
                    </div>

                    <div className={styles.col}>
                        <h4>Locations</h4>
                        <Link href="#">Downtown</Link>
                        <Link href="#">Westside</Link>
                        <Link href="#">North Hills</Link>
                    </div>

                    <div className={styles.col}>
                        <h4>Support</h4>
                        <Link href="#">Member Login</Link>
                        <Link href="#">Class FAQ</Link>
                        <Link href="#">Contact Us</Link>
                    </div>

                    <div className={styles.col}>
                        <h4>Follow</h4>
                        <div className={styles.socials}>
                            <Link href="#">IG</Link>
                            <Link href="#">YT</Link>
                            <Link href="#">FB</Link>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>© {new Date().getFullYear()} Pulse Fitness. Built for performance.</p>
                </div>
            </div>
        </footer>
    );
}
