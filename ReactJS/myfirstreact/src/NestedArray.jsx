import React from 'react'
import {userData} from './data'

console.log(userData)
const NestedArray = () => {
  return (
    <div>
      <h2>NestedArray</h2>
      {userData.map((user,index) => {
         return(
          <div className="nestedArray-div" key={index}>
            <div className="index-num">{index}</div>
            <div><b>UserName : </b>{user.username}</div>
            <div><b>Email : </b>{user.email}</div>
            <div><b>Address - Street : </b>{user.address.street}</div>


          </div>
         )
      })}
    </div>
  )
}

export default NestedArray