import {useState} from 'react';

import Greeting from "../Greeting/Greeting.tsx";
import NameChangeButton from "../NameChangeButton/NameChangeButton.tsx";
import Card from "../Card/Card.tsx";

import styles from "./Container.module.css";


const names = ['Арман', 'Даниил', 'Дмитрий', 'Руслан', 'Максим', 'Гоша'];

const cards = [
    {
        title: 'Тайлер Дёрден',
        description: 'Первое правило клуба: никому не рассказывать о клубе.',
        backgroundColor: '#e8e1d9',
        children: <span>Бойцовский клуб</span>
    },
    {
        title: 'Уолтер Уайт',
        description: 'Начал с одной небольшой проблемы и немного увлёкся.',
        backgroundColor: '#e9e1d2',
    },

    {
        title: 'Шрек',
        description: 'Не любит гостей, но почему-то постоянно их принимает.',
        backgroundColor: '#dcebd4',
    },
    {
        title: 'Тони Сопрано',
        description: 'Семейный человек. Просто у него немного специфическая работа.',
        backgroundColor: '#e8e8e8',
        children: <span>Клан Сопрано</span>
    },
    {
        title: 'Рик Санчез',
        description: 'Гениальный учёный, которому категорически нельзя давать алкоголь.',
        backgroundColor: '#dff0dc',
        children: <span>Рик и Морти</span>
    },
    {
        title: 'Джон Уик',
        description: 'Просто хотел спокойно пожить. Но у кого-то были другие планы.',
        backgroundColor: '#dce4ef',
    },
]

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
                <Greeting name={name} isChanged={isChanged}/>
                <NameChangeButton onNameChange={handleNameChange}/>
            </div>

            <div className={styles.card_list}>
                {cards.map((card) => (
                    <Card title={card.title} description={card.description} backgroundColor={card.backgroundColor}>
                        {card.children}
                    </Card>
                ))}
            </div>
        </main>
    );
}

export default Container;