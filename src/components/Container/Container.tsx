import { useState } from 'react';

import Card from "../Card/Card.tsx";
import cards from "./CardsEnum.tsx"

import styles from "./Container.module.css";
import Greeting from "./Greeting/Greeting.tsx";
import NameChangeButton from "./NameChangeButton/NameChangeButton.tsx";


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
            <div className={ styles.greeting_section }>
                <Greeting name={ name } isChanged={ isChanged }/>
                <NameChangeButton onNameChange={ handleNameChange }/>
            </div>

            <div className={ styles.card_list }>
                { cards.map((card) => (
                    <Card key={ card.id } title={ card.title } description={ card.description }
                          backgroundColor={ card.backgroundColor }>
                        { card.children }
                    </Card>
                )) }
            </div>
        </main>
    );
}

export default Container;