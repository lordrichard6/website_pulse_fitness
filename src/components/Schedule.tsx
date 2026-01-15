"use client";
import styles from './Schedule.module.css';
import { useState } from 'react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const scheduleData = {
    Mon: [
        { time: "06:00", class: "HIIT Blast", trainer: "Alex" },
        { time: "07:30", class: "Power Lift", trainer: "Sarah" },
        { time: "17:30", class: "Cross Training", trainer: "Mike" },
        { time: "19:00", class: "Cardio Kick", trainer: "Jen" }
    ],
    Tue: [
        { time: "06:00", class: "Group Cycle", trainer: "Dave" },
        { time: "07:30", class: "HIIT Blast", trainer: "Alex" },
        { time: "17:30", class: "Power Lift", trainer: "Sarah" },
        { time: "19:00", class: "Recovery", trainer: "Emma" }
    ],
    Wed: [
        { time: "06:00", class: "Cross Training", trainer: "Mike" },
        { time: "07:30", class: "Cardio Kick", trainer: "Jen" },
        { time: "17:30", class: "HIIT Blast", trainer: "Alex" },
        { time: "19:00", class: "Group Cycle", trainer: "Dave" }
    ],
    Thu: [
        { time: "06:00", class: "Power Lift", trainer: "Sarah" },
        { time: "07:30", class: "Recovery", trainer: "Emma" },
        { time: "17:30", class: "Cross Training", trainer: "Mike" },
        { time: "19:00", class: "HIIT Blast", trainer: "Alex" }
    ],
    Fri: [
        { time: "06:00", class: "Cardio Kick", trainer: "Jen" },
        { time: "07:30", class: "Group Cycle", trainer: "Dave" },
        { time: "17:30", class: "Power Lift", trainer: "Sarah" },
        { time: "18:30", class: "Beer & Barbell", trainer: "All" }
    ],
    Sat: [
        { time: "08:00", class: "Weekend Warrior", trainer: "Mike" },
        { time: "10:00", class: "Recovery", trainer: "Emma" }
    ],
    Sun: [
        { time: "09:00", class: "Open Gym", trainer: "Staff" },
        { time: "10:30", class: "Yoga Flow", trainer: "Emma" }
    ]
};

export default function Schedule() {
    const [activeDay, setActiveDay] = useState('Mon');

    return (
        <section id="schedule" className={`section-padding ${styles.schedule}`}>
            <div className="container">
                <div className={styles.header}>
                    <h2>Train <span className="text-neon">Daily</span></h2>
                </div>

                <div className={styles.tabs}>
                    {days.map(day => (
                        <button
                            key={day}
                            className={`${styles.tab} ${activeDay === day ? styles.active : ''}`}
                            onClick={() => setActiveDay(day)}
                        >
                            {day}
                        </button>
                    ))}
                </div>

                <div className={styles.table}>
                    {scheduleData[activeDay as keyof typeof scheduleData].map((session, i) => (
                        <div key={i} className={styles.row}>
                            <div className={styles.time}>{session.time}</div>
                            <div className={styles.classInfo}>
                                <span className={styles.className}>{session.class}</span>
                                <span className={styles.trainer}>w/ {session.trainer}</span>
                            </div>
                            <button className={styles.bookBtn}>Book Base</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
