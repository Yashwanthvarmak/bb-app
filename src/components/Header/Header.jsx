import HeaderNav from "./HeaderNav";
import HeaderTop from "./HeaderTop";
import "./styles.css";

function Header() {
    return (
        <div className="header-main">
            <div className="main-margin vbox">
                <HeaderTop />
                <HeaderNav />
            </div>
        </div>
    );
}

export default Header;