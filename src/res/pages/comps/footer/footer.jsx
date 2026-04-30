import './footer.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <p>© {currentYear} | Создано: Ваше Имя</p>
            <p>Автор: Кутузова Е.В.</p>
        </footer>
    );
}