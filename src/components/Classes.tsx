import styles from './Classes.module.css';
import { Dumbbell, Activity, Timer, Users, Flame, Zap } from 'lucide-react';

const classes = [
    { icon: Flame, title: "HIIT Blast", desc: "High intensity intervals designed to torch maximum calories in 45 mins. Intense/Advanced.", color: "#FF4D00" },
    { icon: Dumbbell, title: "Power Lift", desc: "Focus on compound movements and heavy lifting technique. Build raw strength.", color: "#CCFF00" },
    { icon: Activity, title: "Cardio Kick", desc: "Martial arts inspired cardio workout. Punch, kick, and sweat your way fit.", color: "#00E5FF" },
    { icon: Users, title: "Group Cycle", desc: "Rhythm-based cycling in our immersive dark room with neon visuals.", color: "#E040FB" },
    { icon: Timer, title: "Cross Training", desc: "Functional fitness blending gymnastics, lifting, and cardio.", color: "#FFD600" },
    { icon: Zap, title: "Recovery", desc: "Active recovery sessions focusing on mobility, flexibility, and core.", color: "#00FF90" },
];

export default function Classes() {
    return (
        <section id="classes" className={`section-padding ${styles.classes}`}>
            <div className="container">
                <div className={styles.header}>
                    <h2>Programs</h2>
                    <h3>Find Your <span className="text-neon">Fire</span></h3>
                </div>

                <div className={styles.grid}>
                    {classes.map((c, i) => (
                        <div key={i} className={styles.card}>
                            <div className={styles.iconBox} style={{ color: c.color }}>
                                <c.icon size={32} />
                            </div>
                            <h4 className={styles.cardTitle}>{c.title}</h4>
                            <p className={styles.cardDesc}>{c.desc}</p>
                            <div className={styles.barWrapper}>
                                <div className={styles.bar} style={{ width: '70%', backgroundColor: c.color }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
