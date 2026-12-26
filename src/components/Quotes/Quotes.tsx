import { useEffect, useRef, useState } from "react";

import QuoteCard from './QuoteCard/QuoteCard.tsx';
import CategorySelect from './CategorySelect/CategorySelect.tsx';

import styles from './Quotes.module.css';

interface QuoteProps {
    quote: string;
    author: string;
    category: string;
}

function Quotes() {
    const [quote, setQuote] = useState<QuoteProps | null>(null);
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");
    const [requestId, setRequestId] = useState(0);

    const isInitialRequest = useRef(true);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchQuote() {
            setStatus("loading");
            setQuote(null);

            let url = '/api/quoteoftheday';

            if (!isInitialRequest.current) {
                url = '/api/randomquotes';

                if (category) {
                    url += '?categories=' + category;
                }
            }

            try {
                const response = await fetch(url, {
                    signal: controller.signal
                })

                if (!response.ok) {
                    throw new Error(`Ошибка запроса ${ url }. Статус: ${ response.status }`);
                }

                const data: QuoteProps[] = await response.json();

                if (data.length == 0) {
                    throw new Error('Цитата не найдена...');
                }

                setQuote(data[0]);
                setStatus('ready');
                isInitialRequest.current = false;
            } catch {
                if (controller.signal.aborted) {
                    return;
                }

                setStatus('error');
            }
        }

        void fetchQuote();

        return () => {
            controller.abort();
        };
    }, [category, requestId]);

    const handleCategoryChange = (value: string) => {
        isInitialRequest.current = false;
        setCategory(value);
    }

    const handleRandomQuote = () => {
        isInitialRequest.current = false;
        setCategory('');
        setRequestId(id => id + 1);
    }

    const handleRetry = () => {
        setRequestId(id => id + 1);
    }

    return (
        <section className={ styles.container }>
            <h2 className={ styles.title }>Цитата дня</h2>

            <div className={ styles.quotes }>
                <CategorySelect
                    value={ category }
                    onChange={ handleCategoryChange }
                />

                { status === "loading" && (
                    <div className={ styles.preloader } role="status" aria-label="Загрузка..."></div>
                ) }

                { status === "error" && (
                    <div className={ styles.error } role="alert">
                        <p>Не удалось загрузить цитату</p>
                        <button type="button" onClick={ handleRetry }>
                            Повторить
                        </button>
                    </div>
                ) }

                { status === "ready" && quote && (
                    <>
                        <QuoteCard quote={ quote }/>

                        <button type="button" onClick={ handleRandomQuote }>
                            Получить случайную цитату
                        </button>
                    </>
                ) }
            </div>
        </section>
    )
}

export default Quotes;