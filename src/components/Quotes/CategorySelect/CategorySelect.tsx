import { categories } from '../../../data/categories.ts';

import styles from './CategorySelect.module.css';

interface CategorySelectProps {
    value: string;
    onChange: (value: string) => void;
}

function CategorySelect({ value, onChange }: CategorySelectProps) {
    return (
        <select
            className={ styles.select }
            value={ value }
            onChange={ event => onChange(event.target.value) }
        >
            <option value="">Любая категория</option>
            { categories.map(category => (
                <option key={ category.value } value={ category.value }>
                    { category.label }
                </option>
            )) }
        </select>
    )
}

export default CategorySelect;