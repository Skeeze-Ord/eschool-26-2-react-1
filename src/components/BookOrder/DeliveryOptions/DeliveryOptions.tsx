import type { Delivery } from "../BookOrder";

import styles from "./DeliveryOptions.module.css";

interface DeliveryOptionsProps {
    delivery: Delivery;
    onChange: (patch: Partial<Delivery>) => void;
}

function DeliveryOptions({ delivery, onChange }: DeliveryOptionsProps) {
    return (
        <section className={ styles.delivery }>
            <h2 className={ styles.title }>Способ получения</h2>

            <div className={ styles.options }>
                <label>
                    <input
                        type="radio"
                        name="delivery"
                        checked={ delivery.type === "pickup" }
                        onChange={ () => onChange({ type: "pickup" }) }
                    />
                    Самовывоз
                </label>

                <label>
                    <input
                        type="radio"
                        name="delivery"
                        checked={ delivery.type === "courier" }
                        onChange={ () => onChange({ type: "courier" }) }
                    />
                    Курьер
                </label>
            </div>

            { delivery.type === "courier" && (
                <div className={ styles.details }>
                    <label className={ styles.field }>
                        <p>Адрес доставки <span className={styles.required}>*</span></p>
                        <input
                            type="text"
                            value={ delivery.address }
                            onChange={ event => onChange({ address: event.target.value }) }
                            placeholder="Введите адрес"
                        />
                    </label>

                    <label className={ styles.checkbox }>
                        <input
                            type="checkbox"
                            checked={ delivery.giftWrap }
                            onChange={ event => onChange({ giftWrap: event.target.checked }) }
                        />
                        Подарочная упаковка (+100 ₽)
                    </label>
                </div>
            ) }

            { delivery.type === "pickup" && (
                <div className={ styles.details }>
                    <label className={ styles.field }>
                        <p>Пункт самовывоза <span className={styles.required}>*</span></p>
                        <select
                            value={ delivery.point }
                            onChange={ event => onChange({ point: event.target.value }) }
                        >
                            <option value="">Выберите пункт</option>
                            <option value="ул. Ленина, 10">ул. Ленина, 10</option>
                            <option value="ул. Мира, 25">ул. Мира, 25</option>
                            <option value="ул. Республики, 50">ул. Республики, 50</option>
                        </select>
                    </label>
                </div>
            ) }
        </section>
    );
}

export default DeliveryOptions;
