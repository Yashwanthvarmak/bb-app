import Headerlogo from "./Headerlogo";
import HeaderSearch from "./HeaderSearch";
import HeaderTopRightNav from "./HeaderTopRightNav";

export default function HeaderTop() {
    return(
        <>
        <div className="header-top">
            <Headerlogo />
            <HeaderSearch /> 
            <HeaderTopRightNav />
        </div>
        <div className="brand"><b>BAJAJ FINANCE LIMITED</b></div>
        </>
    )
}