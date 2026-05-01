import React,{useState} from 'react'

function UserInput() {
  const [input,setInput] = useState('');
  return (
    <div>
      UserInput
      <input type='text' value = {input} onChange={(e)=>setInput(e.target.value)}/>
      <p>User Input: {input}</p>
    </div>
  )
}

export default UserInput