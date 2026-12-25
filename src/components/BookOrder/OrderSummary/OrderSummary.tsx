import styles from "./OrderSummary.module.css";

interface OrderSummaryProps {
    booksCount: number;
    total: number;
}

function OrderSummary({ booksCount, total }: OrderSummaryProps) {
    return (
        <section className={ styles.summary }>
            <h2 className={ styles.title }>Ваш заказ</h2>

            <div className={ styles.row }>
                <span>Количество книг</span>
                <span>{ booksCount }</span>
            </div>

            <div className={ styles.divider }></div>

            <div className={ styles.total }>
                <span>Итого</span>
                <span>{ total.toLocaleString("ru-RU") } ₽</span>
            </div>
        </section>
    );
}

export default OrderSummary;
