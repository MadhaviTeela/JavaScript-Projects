import React,{useState} from 'react'

function ToggleSwitch() {
  const [isToggled,setIsToggled] = useState(false);
  const handleToggle = () => {
    setIsToggled(!isToggled);
  }
  return (
    <div>ToggleSwitch
      <label>
        <input type='checkbox' onChange={handleToggle}/>
      </label>
      <p>{isToggled ?" On " : "Off"}</p>
    </div>
  )
}

export default ToggleSwitch