import { NavLink } from 'react-router';

import styles from './NotFound.module.css';

function NotFound() {
    return (
        <section className={ styles.not_found }>
            <span className={ styles.code }>404</span>

            <h1>Страница не найдена</h1>
            <h2>Возможно, она была удалена или вы перешли по неверной ссылке</h2>

            <NavLink to="/" className={ styles.link }>
                Вернуться на главную
            </NavLink>
        </section>
    )
}

export default NotFound;