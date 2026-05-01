import React,{useState} from 'react'
const ClickEvent = () => {
  const [number,setNumber] = useState(0);

  const increment = () =>{
    setNumber(number + 1)
  }
  const decrement = () =>{
    if(number > 1){
    setNumber(number - 1)
    }
  }
  const reset = () =>{
    setNumber(0)
  }
  // const decrement = () => {
  //   setNumber(number - 1)
  // }
   return(
    <div>ClickEvent
      <h1>{number}</h1>
      <button onClick = {increment}>Increment</button>
      <button onClick = {decrement}>Decrement</button>
      <button onClick = {reset}>Reset</button>
    </div>
   )
}
export default ClickEvent