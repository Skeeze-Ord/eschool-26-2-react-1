import { useRef, useState } from 'react'
import CardList from '../CardList/CardList.tsx'
import { filterCards } from '../../../data/filterCards.ts'
import { initialCards } from '../../../data/initialCards.ts'

import styles from './CardsUncontrolled.module.css'

function CardsUncontrolled() {
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredCards = filterCards(initialCards, query);

    const handleClear = () => {
        setQuery('');

        if (inputRef.current) {
            inputRef.current.value = '';
            inputRef.current.focus();
        }
    }

    return (
        <div className={ styles.container }>
            <h2 className={ styles.title }>Неконтролируемый поиск</h2>

            <div className={ styles.search }>
                <input ref={ inputRef }
                       type="text"
                       onChange={ e => setQuery(e.target.value) }
                       placeholder="Поиск..."
                />

                <button type="button" onClick={ handleClear }>
                    Очистить ×
                </button>
            </div>

            <CardList cards={ filteredCards }/>
        </div>
    )
}

export default CardsUncontrolled;