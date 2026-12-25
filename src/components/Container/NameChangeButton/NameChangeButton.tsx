import styles from "./NameChangeButton.module.css";

interface NameChangeButtonProps {
    onNameChange: () => void;
}

function NameChangeButton({ onNameChange }: NameChangeButtonProps) {
    return (
        <button className={ styles.button } onClick={ onNameChange }>
            Поменять имя
        </button>
    );
}

export default NameChangeButton;