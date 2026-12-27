import styles from './TimerControls.module.css';

interface TimerControlsProps {
    isRunning: boolean;
    onToggle: () => void;
    onForward: () => void;
    onBackward: () => void;
    onReset: () => void;
}

function TimerControls({ isRunning, onToggle, onForward, onBackward, onReset }: TimerControlsProps) {
    return (
        <div className={ styles.controls }>
            <button type="button" onClick={ onToggle }>
                { isRunning ? 'Стоп' : 'Старт' }
            </button>

            <button type="button" onClick={ onBackward }>
                -5 сек
            </button>

            <button type="button" onClick={ onForward }>
                +5 сек
            </button>

            <button type="button" onClick={ onReset }>
                Сброс
            </button>
        </div>
    )
}

export default TimerControls;