import React from 'react'

function KeyboardEvent() {
  const handleKeyPress = (event) => {
    console.log(`Key pressed : ${event.key}`)
  }
  return (
    <div>KeyboardEvent
      <input type="text" onKeyDown = {handleKeyPress} placeholder='Press a key' />
    </div>
  )
}

export default KeyboardEvent