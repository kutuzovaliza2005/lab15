import './main.css'
import Header from "../../comps/head/header";
import Main from "../../comps/main/main";
import Footer from "../../comps/footer/footer";


export default function MainPage() {
    return (
        <div className="mainpage">
            <Header />
            <br />
            <Main />
            <br />
            <Footer />
        </div>
    )
}