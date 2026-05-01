import React,{useState} from 'react'

function SubmitEvent(){
  const [inputValue,setInputValue] = useState('')

  const handleSubmit = (event) =>{
    event.preventDefault();
    alert(`You entered : ${inputValue}`);
  }
  return(
    <form onSubmit = {handleSubmit}>
      <label>
        Emter something :
      </label>
      <input type = "text" value = {inputValue} onChange ={(e) => setInputValue(e.target.value)} />

      <p>You Typed :{inputValue}</p>

    </form>
    // <div>SubmitEvent
 
    // </div>
  )
}
export default SubmitEvent
