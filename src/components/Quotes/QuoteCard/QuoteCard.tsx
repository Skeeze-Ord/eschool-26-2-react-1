import type { Quote } from '../types.ts';

import styles from './QuoteCard.module.css';

interface QuoteCardProps {
    quote: Quote;
}

function QuoteCard({ quote }: QuoteCardProps) {
    return (
        <div className={styles.card}>
            <p className={styles.text}>{quote.quote}</p>
            <p className={styles.author}>{quote.author}</p>
        </div>
    )
}

export default QuoteCard;