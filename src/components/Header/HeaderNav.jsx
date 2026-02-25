import { categories } from "../../Data/categories";
import "./styles.css";

function HeaderNav() {
    return (
        <div className="nav-container">
           {categories.map( (item)=>{
            return(<div>
                {item.name}
            </div>
                )
           } )}
        </div>
    );
}

export default HeaderNav;