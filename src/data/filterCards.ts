import type { CardData } from './initialCards.ts';

export function filterCards(cards: CardData[], query: string) {
    const q = query.toLowerCase().trim();

    return cards.filter(card =>
        card.title.toLowerCase().includes(q)
        || card.description.toLowerCase().includes(q)
    );
}
