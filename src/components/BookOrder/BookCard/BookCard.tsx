import type { Book } from "../BookOrder";
import { useState } from "react";

import styles from "./BookCard.module.css";

interface BookCardProps {
    book: Book;
    onChange: (patch: Partial<Book>) => void;
    onReset: () => void;
}

function BookCard({ book, onChange }: BookCardProps) {
    const [initialBook] = useState(book);

    const isChanged = book.qty !== initialBook.qty
        || book.type !== initialBook.type
        || book.cover !== initialBook.cover;

    return (
        <div className={ styles.card }>
            <div className={ styles.info }>
                <h3 className={ styles.title }>{ book.title }</h3>
                <p className={ styles.author }>{ book.author }</p>
                <p className={ styles.price }>{ book.price } ₽</p>

                { isChanged && (
                    <button
                        type="button"
                        className={ styles.reset }
                        onClick={ () => onChange({ cover: undefined, ...initialBook }) }
                        disabled={ !isChanged }
                    >
                        Сбросить
                    </button>
                ) }

            </div>

            <div className={ styles.controls }>
                <div className={ styles.quantity }>
                    <button
                        type="button"
                        onClick={ () => onChange({ qty: Math.max(0, book.qty - 1) }) }
                        disabled={ book.qty == 0 }
                    >
                        −
                    </button>

                    <span>{ book.qty }</span>

                    <button
                        type="button"
                        onClick={ () => onChange({ qty: book.qty + 1 }) }
                    >
                        +
                    </button>
                </div>

                <div className={ styles.options }>
                    <label>
                        <input
                            type="radio"
                            name={ `type-${ book.id }` }
                            checked={ book.type === "paper" }
                            onChange={
                                () => onChange({
                                    type: "paper",
                                    cover: "soft"
                                })
                            }
                        />
                        Бумажная
                    </label>

                    <label>
                        <input
                            type="radio"
                            name={ `type-${ book.id }` }
                            checked={ book.type === "ebook" }
                            onChange={
                                () => onChange({
                                    type: "ebook",
                                    cover: undefined
                                })
                            }
                        />
                        Электронная
                    </label>
                </div>

                { book.type === "paper" && (
                    <div className={ styles.options }>
                        <label>
                            <input
                                type="radio"
                                name={ `cover-${ book.id }` }
                                checked={ book.cover === "soft" }
                                onChange={ () => onChange({ cover: "soft" }) }
                            />
                            Мягкая обложка
                        </label>

                        <label>
                            <input
                                type="radio"
                                name={ `cover-${ book.id }` }
                                checked={ book.cover === "hard" }
                                onChange={ () => onChange({ cover: "hard" }) }
                            />
                            Твёрдая обложка (+200 ₽)
                        </label>
                    </div>
                ) }
            </div>
        </div>
    );
}

export default BookCard;
