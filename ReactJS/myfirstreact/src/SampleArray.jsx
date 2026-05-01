import React from 'react'


let sampleArray = ["Apple","Mango",35,{userName : "Mad"}]
// let fruits = ["Apple","Mango"]
let players = [
  {
    cricket : "Dhoni",
    tennis : "Sania",
    chess : "Anand",
    hockey : "Dyan Chand"
}

]


const SampleArray = () => {
  return (
    <div>SampleArray:<br></br>
      {sampleArray[0]}
      {/* {SampleArray[3].userName} */}
      <h2>{sampleArray[0]} is red in color</h2>

      <h2>Number : {sampleArray[2]}</h2>
      {/* <h2>Object : {sampleArray[3]}</h2> */}
      <h2>PLAYERS</h2>
      {players.map((item,index) => {
        return(
          <div key = {index}>
            <h2>My fav Cricketer : {item.cricket}</h2>
            <h2>My fav Tennis Player : {item.tennis}</h2>
            <h2>My fav Chess Player : {item.chess}</h2>
            <h2>My fav Hockey Player : {item.hockey}</h2>

          </div>
        )
      })}
      {players[0].chess}<br></br>
      {players[0].cricket}<br></br>
      {players[0].tennis}<br></br>
      {players[0].hockey}<br></br>

    </div>
  )
}

export default SampleArray