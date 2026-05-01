import './App.css';
import FunctionalComp from './Components/FunctionalComp';
import ClassComp,{ClassComp1} from './Components/ClassComp';
import { Click } from './Components/Click';
import { Counter } from './Components/Counter';
// import UpdateComp from './Components/HigherOrder';
function App() {
  return (
    <div>
      <h1>
        Hello World!<br></br>
        <i>Madhavi Teela here</i>
      </h1>
      <FunctionalComp></FunctionalComp>
      <ClassComp></ClassComp>
      <ClassComp1></ClassComp1>
      <Click></Click>
      <Counter></Counter>
    </div>
  );
}

export default App;
