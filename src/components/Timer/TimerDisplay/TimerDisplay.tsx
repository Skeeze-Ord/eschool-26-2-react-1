import styles from './TimerDisplay.module.css';

interface TimerDisplayProps {
    seconds: number;
}

function TimerDisplay({ seconds }: TimerDisplayProps) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formatTime = `${ String(minutes).padStart(2, "0") }:${ String(remainingSeconds).padStart(2, "0") }`;

    return (
        <div className={ styles.display }>{ formatTime }</div>
    )
}

export default TimerDisplay;