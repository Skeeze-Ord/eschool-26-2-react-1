import styles from "./Header.module.css"
import { NavLink } from 'react-router'

function Header() {
    return (
        <header className={ styles.header }>
            <nav className={ styles.navigation }>
                <NavLink to="/">Главная</NavLink>
                <NavLink to="/books">Заказ книг</NavLink>
                <NavLink to="/cards">Карточки с фильтром</NavLink>
                <NavLink to="/timer">Таймер</NavLink>
                <NavLink to="/quotes">Цитаты</NavLink>
            </nav>

            <h1>Это мой первый React-проект!</h1>
        </header>
    );
}

export default Header;