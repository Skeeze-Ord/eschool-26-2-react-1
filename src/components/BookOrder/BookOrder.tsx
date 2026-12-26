import styles from "./BookOrder.module.css"

import { useState } from "react";
import BookCard from './BookCard/BookCard.tsx'
import DeliveryOptions from "./DeliveryOptions/DeliveryOptions.tsx";
import GiftSection from "./GiftSection/GiftSection.tsx";
import OrderSummary from "./OrderSummary/OrderSummary.tsx";

type BookType = 'paper' | 'ebook';
type CoverType = 'soft' | 'hard';
type DeliveryType = 'pickup' | 'courier';

export interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
    qty: number;
    type: BookType;
    cover?: CoverType;
}

export interface Delivery {
    type: DeliveryType;
    address: string;
    point: string;
    giftWrap: boolean;
}

const initialBooks: Book[] = [
    { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
    { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
    { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' }
];

const initialDelivery: Delivery = {
    type: 'pickup',
    address: '',
    point: '',
    giftWrap: false
};

function getBookPrice(book: Book) {
    const isHardCover = book.type === 'paper' && book.cover === 'hard';

    return isHardCover ? book.price + 200 : book.price;
}

function BookOrder() {
    const [books, setBooks] = useState<Book[]>(initialBooks);
    const [delivery, setDelivery] = useState<Delivery>(initialDelivery)
    const [isGift, setIsGift] = useState<boolean>(false);
    const [giftNote, setGiftNote] = useState<string>('');
    const [sent, setSent] = useState<boolean>(false);

    const handleBookChange = (id: number, patch: Partial<Book>) => {
        setBooks(prevBooks =>
            prevBooks.map(book =>
                book.id === id ? { ...book, ...patch } : book
            )
        );

        setSent(false);
    }

    const handleDeliveryChange = (patch: Partial<Delivery>) => {
        setDelivery(prevState => ({
            ...prevState, ...patch
        }))

        setSent(false);
    }

    const handleGiftChange = (patch: { isGift?: boolean; giftNote?: string }) => {
        if (patch.isGift !== undefined) {
            setIsGift(patch.isGift);
        }

        if (patch.giftNote !== undefined) {
            setGiftNote(patch.giftNote);
        }

        setSent(false);
    }

    const handleSubmit = () => {
        setSent(true);
    }

    const handleReset = () => {
        setBooks(initialBooks);
        setDelivery(initialDelivery);
        setIsGift(false);
        setGiftNote('');
        setSent(false);
    }

    const booksCount = books.reduce((sum, book) => sum + book.qty, 0);

    const booksPrice = books.reduce((sum, book) => sum + book.qty * getBookPrice(book), 0);
    const wrapPrice = delivery.type === 'courier' && delivery.giftWrap ? 100 : 0;
    const total = booksPrice + wrapPrice;

    const order = {
        books: books.filter((book) => book.qty > 0),
        delivery: delivery.type == 'pickup'
            ? { type: delivery.type, point: delivery.point }
            : { type: delivery.type, address: delivery.address, giftWrap: delivery.giftWrap },
        isGift: isGift,
        giftNote: delivery.type === 'courier' ? giftNote : null,
        booksCount: booksCount,
        total: total
    }

    const isAddressMissing =
        (delivery.type === 'courier' && !delivery.address.trim())
        || (delivery.type === 'pickup' && !delivery.point);

    const canSubmit = booksCount > 0 && !isAddressMissing;

    return (
        <section className={ styles.container }>
            <h1 className={ styles.title }>Заказ книг</h1>

            <div className={ styles.books }>
                { books.map(book => (
                    <BookCard
                        key={ book.id }
                        book={ book }
                        onChange={ patch => handleBookChange(book.id, patch) }
                    />
                )) }
            </div>

            <DeliveryOptions
                delivery={ delivery }
                onChange={ handleDeliveryChange }
            />

            <GiftSection
                isGift={ isGift }
                giftNote={ giftNote }
                onChange={ handleGiftChange }
            />

            <OrderSummary
                booksCount={ booksCount }
                total={ total }
            />

            <div className={ styles.actions }>
                <button
                    type="button"
                    onClick={ handleSubmit }
                    disabled={ !canSubmit }
                >
                    Оформить заказ
                </button>

                <button
                    type="button"
                    onClick={ handleReset }
                >
                    Сбросить
                </button>
            </div>

            { sent && (
                <div className={ styles.result }>
                    <h2>Заказ оформлен</h2>
                    <pre>
                        { JSON.stringify(order, null, 2) }
                    </pre>
                </div>
            ) }
        </section>
    );
}

export default BookOrder;