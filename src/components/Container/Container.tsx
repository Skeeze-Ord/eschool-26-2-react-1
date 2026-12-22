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
                <Card title="HTML" description="Язык разметки" backgroundColor="#e3f2fd">
                    <span>HTML</span>
                </Card>

                <Card title="CSS" description="Язык стилей" backgroundColor="#fce4ec">
                    <span>CSS</span>
                </Card>

                <Card title="JavaScript" description="Язык программирования" backgroundColor="#fff9c4">
                    <span>JS</span>
                </Card>

                <Card title="React" description="Библиотека для интерфейсов" backgroundColor="#e8f5e9">
                    <span>React</span>
                </Card>

                <Card title="TypeScript" description="JavaScript с типизацией" backgroundColor="#e1f5fe" />

                <Card title="Vite" description="Инструмент сборки" backgroundColor="#f3e5f5" />
            </div>
        </main>
    );
}

export default Container;