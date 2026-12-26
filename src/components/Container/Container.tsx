import { useState } from 'react';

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
        <section>
            <div className={ styles.greeting_section }>
                <Greeting name={ name } isChanged={ isChanged }/>
                <NameChangeButton onNameChange={ handleNameChange }/>
            </div>
        </section>
    );
}

export default Container;