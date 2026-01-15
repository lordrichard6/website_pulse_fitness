import Image from 'next/image';
import styles from './Hero.module.css';
import { Play } from 'lucide-react';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <Image
                src="/hero.png"
                alt="Pulse Fitness Gym"
                fill
                className={styles.bgImage}
                priority
            />
            <div className={styles.overlay}></div>

            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        PUSH YOUR <span className="text-neon">LIMITS</span>
                    </h1>
                    <h2 className={styles.subtitle}>
                        TRAIN LIKE A CHAMPION
                    </h2>
                    <p className={styles.desc}>
                        Join the elite community dedicated to high-performance functional training.
                        No excuses. Just results.
                    </p>

                    <div className={styles.actions}>
                        <a href="#join" className="btn btn-primary">Start Free Trial</a>
                        <a href="#video" className={styles.videoBtn}>
                            <div className={styles.playIcon}><Play size={20} fill="currentColor" /></div>
                            <span>Watch Video</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
