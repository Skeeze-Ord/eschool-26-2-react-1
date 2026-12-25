import styles from "./Greeting.module.css"

interface GreetingProps {
    name: string;
    isChanged: boolean;
}

function Greeting({ name, isChanged }: GreetingProps) {
    return (
        <div className={ styles.greeting }>
            <p className={ styles.subtitle }>Добро пожаловать!</p>

            <p className={ styles.title }>
                { isChanged
                    ? `Привет, у тебя поменялось имя, теперь ты ${ name }!`
                    : `Привет, ${ name }!` }
            </p>
        </div>
    );
}

export default Greeting;