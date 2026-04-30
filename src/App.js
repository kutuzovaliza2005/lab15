import './App.css';
import { Link, Routes, Route } from 'react-router-dom';

function Header() {
    return (
        <header style={styles.header}>
            <nav style={styles.nav}>
                <Link to="/news" style={styles.link}>Новости</Link>
                <Link to="/about" style={styles.link}>О проекте</Link>
                <Link to="/contacts" style={styles.link}>Контакты</Link>
            </nav>
        </header>
    );
}

function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer style={styles.footer}>
            <p>Создано: Кутузова Елизавета</p>
            <p>Автор: Кутузова Е.В.</p>
        </footer>
    );
}

function Section() {
    return (
        <div style={styles.section}>
            <h3>Секция</h3>
            <img src="/коала.png" alt="Коала" style={{ width: '100%', borderRadius: '8px' }} />
        </div>
    );
}

function News() {
    return (
        <>
            <h1>Новости</h1>
            <p>Текст новостей. Здесь может быть любая информация. Например, о коале.</p>
        </>
    );
}

function About() {
    return (
        <>
            <h1>Южный федеральный университет</h1>
            <p>Информация о лаборароной работе 15.</p>
        </>
    );
}

function Contacts() {
    return (
        <>
            <h1>Контакты</h1>
            <p>Телефон: +7 909 426-22-15</p>
        </>
    );
}

function NotFound() {
    return <h1>404 — Страница не найдена</h1>;
}

function Article() {
    return (
        <div style={styles.article}>
            <Routes>
                <Route path="/news" element={<News />} />
                <Route path="/about" element={<About />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
}

function Aside() {
    return (
        <div style={styles.aside}>
            <h3>Информация</h3>
            <p>Кутузова Елизавета Владимировна</p>
        </div>
    );
}

export default function App() {
    return (
        <div className="App">
            <Header />
            <div style={styles.gridContainer}>
                <Section />
                <Article />
                <Aside />
            </div>
            <Footer />
        </div>
    );
}

const styles = {
    header: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        backgroundColor: '#008080',
        padding: '1rem',
        zIndex: 1000,
    },
    nav: {
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
    },
    link: {
        color: 'white',
        textDecoration: 'none',
        fontSize: '18px',
    },
    footer: {
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        backgroundColor: '#6B8E23',
        color: 'white',
        textAlign: 'center',
        padding: '0.5rem',
        fontSize: '14px',
        zIndex: 1000,
    },
    gridContainer: {
        display: 'grid',
        gridTemplateColumns: '1fr 3fr 1fr',
        marginTop: '80px',
        marginBottom: '60px',
        minHeight: 'calc(100vh - 140px)',
    },
    section: {
        backgroundColor: '#e5ffd9',
        padding: '1rem',
        borderRight: '2px solid black',
    },
    article: {
        backgroundColor: '#FAEBD7',
        padding: '1rem',
        borderRight: '2px solid black',
    },
    aside: {
        backgroundColor: '#e5ffd9',
        padding: '1rem',
    },
};