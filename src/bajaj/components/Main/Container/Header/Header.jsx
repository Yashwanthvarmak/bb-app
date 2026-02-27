import HeaderBottom from "./HeaderBottom/HeaderBottom";
import Headerlogo from "./HeaderTop/Headerlogo";
import HeaderSearch from "./HeaderTop/HeaderSearch";
import HeaderTop from "./HeaderTop/HeaderTop";

import "./styles.css";

export default function Header () {
        return(<>
        <div className="header">
              <HeaderTop />
              <HeaderBottom/>
             
        </div>
        </>) 

        
}