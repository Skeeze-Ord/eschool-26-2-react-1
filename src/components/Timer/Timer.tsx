import { useEffect, useState } from "react";
import TimerDisplay from './TimerDisplay/TimerDisplay.tsx';
import TimerControls from './TimerControls/TimerControls.tsx';

import styles from './Timer.module.css';

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) {
            return;
        }

        const intervalId = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [isRunning]);

    function handleToggle() {
        setIsRunning(running => !running);
    }

    function handleForward() {
        setSeconds(s => s + 5);
    }

    function handleBackward() {
        setSeconds(s => Math.max(0, s - 5));
    }

    function handleReset() {
        setSeconds(0);
        setIsRunning(false);
    }

    return (
        <section className={styles.container}>
            <h2 className={styles.title}>Таймер</h2>

            <div className={styles.timer}>
                <TimerDisplay seconds={seconds} />

                <TimerControls
                    isRunning={isRunning}
                    onToggle={handleToggle}
                    onForward={handleForward}
                    onBackward={handleBackward}
                    onReset={handleReset}
                />
            </div>
        </section>
    );
}
export default Timer;