import MainContainer from "./bajaj/components/Main/Container/MainContainer";
import ColorChanger from "./Basics/ColorChanger";
import Counter from "./Basics/Counter";
import Curossel from "./Basics/Curossel";
import { doSomething, doSomething2, doSomething3, getRounded } from "./Basics/functions";
import { getTotal } from "./Basics/functiontwo";
import Quantity from "./Basics/Quantity";
import SearchInput from "./Basics/SearchInput";
import TodoList from "./Basics/TodoList";
import Employees from "./components/Employees/Employees";





import BBMainContainer from "./components/Main/Container/MainContainer";

function App() {
    const score = 100;
    const tp = doSomething(3, 24, 123)
    const tp2 = 500 - doSomething2(10, 20)
    const tp3 = doSomething3
    console.log("tp is ", tp)
    console.log("tp2 is ","xyz" ,tp2)
    tp3()
    const abc = tp3;
    abc()
    const ds = doSomething
    console.log(ds(1,2,3)) 
    getTotal(1,2) 
    console.log("The sum is", getTotal(5,10) + getTotal(2,4) + doSomething(5,10)); 
    let score2 = getRounded(25.18);
    const slides = [
        {image:"./assets/images/bannerOne.png" ,  id: "one"},
        {image:"./assets/images/bannerTwo.png" ,  id: "two"},
        {image:"./assets/images/bannerThree.png", id:"three"},
        {image:"./assets/images/bannerTwo.png" ,  id: "two"},
        {image:"./assets/images/bannerThree.png", id:"three"},
        {image:"./assets/images/bannerOne.png" ,  id: "one"},




    ];




    return (<>
        <BBMainContainer />
        {/* <MainContainer /> */}

        {/* <Quantity /> */}
        {/* <SearchInput />
        <Counter  />
        <ColorChanger />
        <TodoList />
        <Curossel data={slides}/> */}
        <Employees />
    </>);

}

export default App;