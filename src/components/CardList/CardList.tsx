import type { ReactNode } from 'react';

import styles from "./CardList.module.css";

import Card from '../Card/Card.tsx'

// interface CardList {
//
// }

function CardList({ cards }) {
    return (
        <div className={ styles.card_list }>
            { cards.length > 0 ? (
                cards.map(card => (
                    <Card
                        key={ card.id }
                        title={ card.title }
                        description={ card.description }
                    />
                ))
            ) : (
                <p className={styles.empty}>Ничего не найдено</p>
            ) }
        </div>
    );
}

export default CardList;