import './index.css'
import Navbar from "./components/Navbar"
import TextForm from "./components/TextForm"
import About from './components/About';


function App() {
  return (
    <div className="App">
      {/* <nav>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </nav>
      <div className="container">
        <h1>Hello {name}!</h1>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, asperiores dolores ut natus dolor excepturi voluptatibus consectetur labore nam consequuntur quibusdam, quod culpa quae quis repudiandae. Quidem rerum dicta asperiores.</p>
      </div> */}
        
      {/* <Navbar title="TextUtils" aboutText = "About us"></Navbar> */}
      <Navbar title="TextUtils" aboutText = "About"></Navbar>
      <div className="container my-3">
          <TextForm heading = "Enter the text to analyze below"></TextForm>
          <About/>
      </div>

    </div>
  );
}

export default App;
