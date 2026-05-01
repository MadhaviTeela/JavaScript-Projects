import React from 'react'

function ListItems() {
  const items = ['Item1','Item2','Item3','Item4','Item5'];

  return (
    <div>ListItems
      <ul>
      {items.map((item,index)=>{
        return <li key={index}>{item}</li>
      })}
      </ul>
    </div>
  )
}

export default ListItems