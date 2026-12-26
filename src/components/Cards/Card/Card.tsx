import type { ReactNode } from 'react';

import styles from "./Card.module.css";

interface CardProps {
    title: string;
    description: string;
    backgroundColor?: string;
    children?: ReactNode;
}

function Card({ title, description, backgroundColor, children }: CardProps) {
    return (
        <div className={ styles.card } style={ { backgroundColor } }>
            { children && (
                <div className={ styles.card_content }>
                    { children }
                </div>
            ) }

            <h3>{ title }</h3>
            <p>{ description }</p>
        </div>
    );
}

export default Card;