import HelloWorld from "./HelloWorld";
import Counter from "./Counter";
import UserInput from "./UserInput";
import ListItems from "./ListItems";
import ToggleSwitch from "./ToggleSwitch";
import FetchData from "./FetchData";
import Timer from "./Timer";
function App(){
  return(
    <div>
       <HelloWorld></HelloWorld>
       <Counter></Counter>
       <UserInput></UserInput>
       <ListItems></ListItems>
       <ToggleSwitch></ToggleSwitch>
       <FetchData></FetchData>
       <Timer></Timer>
    </div>
  )
}

export default App;
