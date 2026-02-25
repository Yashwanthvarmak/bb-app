import CartIcon from "./CartIcon";
import Location from "./Location";
import Login from "./Login";
import Logo from "./Logo";
import Search from "./Search";
import "./styles.css";


function HeaderTop() {
    return (
        <div className="header-top">
           <Logo/>
            <Search />      
            <Location />
            <Login />
           <CartIcon />
        </div>

    );
}

export default HeaderTop;