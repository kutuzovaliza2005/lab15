import { Routes, Route } from 'react-router-dom';
import './article.css';

function News() {
    return (
        <>
            <h1>Новости</h1>
            <p>Текст новостей. Здесь может быть любая информация.</p>
        </>
    );
}

function About() {
    return (
        <>
            <h1>Южный федеральный университет</h1>
            <p>Информация о проекте ЮФУ.</p>
        </>
    );
}

function Contacts() {
    return (
        <>
            <h1>Контакты</h1>
            <p>Телефон: +7 909 426 22 15</p>
        </>
    );
}

function NotFound() {
    return <h1>404 — Страница не найдена</h1>;
}

export default function Article() {
    return (
        <div className="article">
            <Routes>
                <Route path="/news" element={<News />} />
                <Route path="/about" element={<About />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
}