import React,{useState} from 'react'

function FocusBlurEvents() {
  const [inputStyle,setInputStyle] = useState({});
  const [message,setMessage] = useState('');

  const handleFocus = () => {
    setInputStyle({borderColor : 'blue',outline: 'none'});
    setMessage('Input is focused!');
  }
  const handleBlur = () => {
    setInputStyle({});
    setMessage('Input lost focus!');
  }
  return (
    <div>FocusBlurEvents
      <input
        type = "text"
        style = {inputStyle}
        onFocus = {handleFocus}
        onBlur = {handleBlur}
        placeholder='Focus on me!'
      />
      <p>{message}</p>
    </div>
  )
}

export default FocusBlurEvents