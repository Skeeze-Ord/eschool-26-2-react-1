import styles from "./GiftSection.module.css";

interface GiftSectionProps {
    isGift: boolean;
    giftNote: string;
    onChange: (patch: { isGift?: boolean; giftNote?: string }) => void;
}

function GiftSection({ isGift, giftNote, onChange }: GiftSectionProps) {
    return (
        <section className={ styles.gift }>
            <label className={ styles.checkbox }>
                <input
                    type="checkbox"
                    checked={ isGift }
                    onChange={ event => onChange({ isGift: event.target.checked }) }
                />
                Это подарок
            </label>

            { isGift && (
                <label className={ styles.field }>
                    Текст для открытки
                    <textarea
                        value={ giftNote }
                        onChange={ event => onChange({ giftNote: event.target.value }) }
                        placeholder="Напишите поздравление..."
                        rows={ 4 }
                    />
                </label>
            ) }
        </section>
    );
}

export default GiftSection;
