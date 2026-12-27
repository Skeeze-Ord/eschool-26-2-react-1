import Card from '../Card/Card.tsx';
import type { CardData } from '../../../data/initialCards.ts'

import styles from './CardList.module.css';

interface CardListProps {
    cards: CardData[];
}

function CardList({ cards }: CardListProps) {
    return (
        <div className={ styles.card_list }>
            { cards.length > 0
                ? (cards.map(card => (
                    <Card
                        key={ card.id }
                        title={ card.title }
                        description={ card.description }
                        backgroundColor={ card.backgroundColor }
                    />
                )))
                : (
                    <p className={ styles.empty }>Ничего не найдено</p>
                )
            }
        </div>
    );
}

export default CardList;