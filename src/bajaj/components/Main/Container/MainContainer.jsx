import Body from "./Body/Body";
import Header from "./Header/Header";
import HeaderBottom from "./Header/HeaderBottom/HeaderBottom";
import "./styles.css"


function MainContainer() {
    return (<>
    <div className="main">
       <Header />
       <Body />
        </div>
    </>);
}

export default MainContainer;