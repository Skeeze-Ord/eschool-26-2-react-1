import { useRef, useState } from 'react'
import CardList from '../CardList/CardList.tsx'
import { filterCards } from '../../../data/filterCards.ts'
import { initialCards } from '../../../data/initialCards.ts'

import styles from './CardsControlled.module.css'

function CardsControlled() {
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredCards = filterCards(initialCards, query);

    const handleClear = () => {
        setQuery('');

        inputRef.current?.focus();
    }

    return (
        <div className={ styles.container }>
            <h2 className={ styles.title }>Контролируемый поиск</h2>

            <div className={ styles.search }>
                <input
                    ref={ inputRef }
                    type="text"
                    value={ query }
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

export default CardsControlled;