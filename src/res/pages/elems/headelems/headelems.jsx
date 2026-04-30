import { Link } from 'react-router-dom';
import './headelems.css';

export default function HeadElems() {
    return (
        <header className="headelems">
            <Link to="/news">Новости</Link>
            <Link to="/about">О проекте</Link>
            <Link to="/contacts">Контакты</Link>
        </header>
    );
}