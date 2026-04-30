import './main.css'
import Section from "../../elems/section/section";
import Article from "../../elems/article/article";
import Aside from "../../elems/aside/aside";

export default function Main() {
    return (
        <div className="main">
            <Section />
            <Article />
            <Aside />
        </div>
    )
}