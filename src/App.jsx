import MainContainer from "./bajaj/components/Main/Container/MainContainer";
import { doSomething, doSomething2, doSomething3 } from "./Basics/functions";
// import BBMainContainer from "./components/Main/Container/MainContainer";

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
    return (<>
        {/* <BBMainContainer /> */}
        <MainContainer />

    </>);

}

export default App;