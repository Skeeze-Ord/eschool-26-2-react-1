import styles from "./Header.module.css"
import { NavLink } from 'react-router'

function Header() {
    const setActive = ({ isActive }) =>(isActive ? "is-active" : "")

    return (
        <header className={styles.header}>
            <nav className={styles.navigation}>
                <NavLink to="/" className={setActive}>Главная</NavLink>
                <NavLink to="/books" className={setActive}>Заказ книг</NavLink>
                <NavLink to="/cards" className={setActive}>Карточки с фильтром</NavLink>
                <NavLink to="/timer" className={setActive}>Таймер</NavLink>
                <NavLink to="/quotes" className={setActive}>Цитаты</NavLink>
            </nav>

            <h1>Это мой первый React-проект!</h1>
        </header>
    );
}

export default Header;