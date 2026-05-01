//import React from 'react';
// import logo from './logo.svg';
// import './App.css';
// import Apple from './Apple';
// import Sample from './example/Sample';
// import './sample.css';



//import './App.css'

//import FirstComponent from './propsContainer/FirstComponent';
//import SecondComponent from './propsContainer/SecondComponent';
//import ThirdComponent from './propsContainer/ThirdComponent';
//import FourthComponent from './propsContainer/FourthComponent';
//let a = "Sweets";
//let b = "Biscuits";
// const user = {
//   Company : 'GOOGLE',
//   CEO : 'Sundar Pichai',
// }
// const exampleCarObject = {
//   model : 'Maruti',
//   year : 2022,
//   dealer : 'Nixon',
//   color : 'red'
// }
//function App() {
 // return (
   /// <div className="App">
       /*{ <Apple />
       <Sample />
       <h1>This is Sample File. </h1> }*/
  //  </div>
  // <div>
  //   <h1>Javascript XML</h1>
  //   <h1>I am Madhavi</h1>
  // </div>
  // <section>
  //   <h1>I like {a},{b}</h1>
  // </section>
  // <div className = "container">
  //   <p className = "para">This is Paragraph</p>
  //   <img className = "samplePicture" src="pictures/istockphoto-1257951336-612x612.jpg" alt="example" />
  // </div>
  // 

  // <div className = "container">
  //    <FirstComponent name="Microsoft"/>
  //   <SecondComponent name={user.CEO}/> 
  //   <ThirdComponent name="Mail"/>
  //   <FourthComponent name="Cmd Prompt"/>
  // </div> 

 // <div className='container'>
    // <SecondComponent car = {exampleCarObject}/> */ 
   // <StateMgm/>
  //</div>
// );
//}
import React,{useState} from 'react'
import ClickEvent from './ClickEvent'
import FirstComponent from './propsContainer/FirstComponent'
import SubmitEvent from './SubmitEvent'
import MouseEvent from './MouseEvent'
import KeyboardEvent from './KeyboardEvent'
import FocusBlurEvents from './FocusBlurEvents'
import ResizeEventListener from './ResizeEventListener'
import FormEvents from './FormEvents'
import SampleArray from './SampleArray'
import NestedArray from './NestedArray'
import './App.css'
import TempList from './TempList'
import UserPageAPI from './UserPageAPI'

const App = () => {
  const [sampleCondition,setSampleCondition] = useState(true)
  
  return(
    <div>
      <h1>Welcome to React</h1>
     {/* /* sampleCondition?"This is True statement" : "This is False Statement" */ }
     {sampleCondition?<FirstComponent/> : "False Statement"}
     <ClickEvent></ClickEvent>
     <SubmitEvent></SubmitEvent>
     <MouseEvent></MouseEvent>
     <KeyboardEvent></KeyboardEvent>
     <FocusBlurEvents></FocusBlurEvents>
     <ResizeEventListener></ResizeEventListener>
     <FormEvents></FormEvents>
     <SampleArray></SampleArray>
     <NestedArray></NestedArray>
     <TempList></TempList>
     <UserPageAPI></UserPageAPI>
    </div>
  )
}

export default App;
