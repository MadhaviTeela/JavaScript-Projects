import './App.css';
import Accordion from './components/accordion';
import RandomColor from './components/RandomColor';

function App() {
  return (
    <div className="App">
      { /* Accordion Component */ }
      <Accordion></Accordion>
      {/* Random Color Component */}
      <RandomColor></RandomColor>
    </div>
  );
}

export default App;
