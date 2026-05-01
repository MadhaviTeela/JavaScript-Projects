import React from 'react'

function MouseEvent() {

  const handleMouseOver = () => {
     console.log('Mouse is over the text!');
  }
  return (
    <div>MouseEvent
      <p onMouseOver = {handleMouseOver}>Hover over this text to trigger a mouse over event.
      </p>
    </div>
  )
}

export default MouseEvent