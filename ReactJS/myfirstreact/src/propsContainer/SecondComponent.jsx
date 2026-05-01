import React from 'react'
const SecondComponent = (props) => {
  //syntax for destructuring
  const {model,year,dealer,color} = props.car;
  return(
    //<div>Second Comp:{props.name}</div>
    <div>
       <div>model : {props.car.model}</div>
       <div>year : {year}</div>
       <div>dealer : {dealer}</div>
       <div>color : {color}</div>
    </div>
    
  )
}
export default SecondComponent