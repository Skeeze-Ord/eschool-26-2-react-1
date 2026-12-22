import {useState} from 'react';

import Greeting from "../Greeting/Greeting.tsx";
import NameChangeButton from "../NameChangeButton/NameChangeButton.tsx";
import Card from "../Card/Card.tsx";

import styles from "./Container.module.css";


const names = ['Арман', 'Даниил', 'Дмитрий', 'Руслан', 'Максим', 'Гоша'];

function getRandomName(currentName?: string): string {
    const availableNames = names.filter(name => name !== currentName);

    return availableNames[Math.floor(Math.random() * availableNames.length)];
}

function Container() {
    const [name, setName] = useState(getRandomName);
    const [isChanged, setIsChanged] = useState(false);

    function handleNameChange() {
        setName(getRandomName(name));
        setIsChanged(true);
    }

    return (
        <main>
            <div className={styles.greeting_section}>
                <Greeting name={name} isChanged={isChanged} />
                <NameChangeButton onNameChange={handleNameChange} />
            </div>

            <div className={styles.card_list}>
                <Card title="Тайлер Дёрден" description="Первое правило клуба: никому не рассказывать о клубе." backgroundColor="#e8e1d9">
                    <span>Бойцовский клуб</span>
                </Card>

                <Card title="Тони Сопрано" description="Семейный человек. Просто у него немного специфическая работа." backgroundColor="#e8e8e8">
                    <span>Клан Сопрано</span>
                </Card>

                <Card title="Рик Санчез" description="Гениальный учёный, которому категорически нельзя давать алкоголь." backgroundColor="#dff0dc">
                    <span>Рик и Морти</span>
                </Card>

                <Card title="Джон Уик" description="Просто хотел спокойно пожить. Но у кого-то были другие планы." backgroundColor="#dce4ef">
                    <span>Джон Уик</span>
                </Card>

                <Card title="Уолтер Уайт" description="Начал с одной небольшой проблемы и немного увлёкся." backgroundColor="#e9e1d2">
                    <span>Во все тяжкие</span>
                </Card>

                <Card title="Шрек" description="Не любит гостей, но почему-то постоянно их принимает." backgroundColor="#dcebd4">
                    <span>Шрек</span>
                </Card>
            </div>
        </main>
    );
}

export default Container;