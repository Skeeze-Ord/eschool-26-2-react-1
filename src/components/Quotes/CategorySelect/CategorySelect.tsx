import styles from './CategorySelect.module.css';

interface CategorySelectProps {
    value: string;
    onChange: (value: string) => void;
}

function CategorySelect({ value, onChange }: CategorySelectProps) {
    return (
        <select
            className={styles.select}
            value={value}
            onChange={event => onChange(event.target.value)}
        >
            <option value="">Любая категория</option>
            <option value="wisdom">Мудрость</option>
            <option value="life">Жизнь</option>
            <option value="love">Любовь</option>
            <option value="humor">Юмор</option>
            <option value="success">Успех</option>
            <option value="courage">Смелость</option>
            <option value="happiness">Счастье</option>
        </select>
    )
}

export default CategorySelect;