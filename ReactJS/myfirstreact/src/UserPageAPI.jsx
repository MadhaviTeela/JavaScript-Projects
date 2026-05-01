import React,{useState,useEffect} from 'react'

const userDetails = "https://jsonplaceholder.typicode.com/posts"
console.log("I'm link from api",userDetails)
const UserPageAPI = () => {

  const [user,setUser] = useState([])
  const userHandler = async() => {
      const response = await fetch(userDetails)   
      const newData = await response.json() 
      setUser(newData)
  }

  // console.log(userHandler())o
useEffect(()=>{
  console.log(userHandler())

},[])
console.log(user)

  return (
    <div>UserPageAPI
      {user.map((item,index) => {
        return(
          <div className="userSection" key = 'index'>
            <h2>{`${index}`}</h2>
            <h3><span>Title : </span>{item.title}</h3>
            <h5><span>Body : </span>{item.body}</h5>
          </div>
        )
      })}
    </div>
  )
}

export default UserPageAPI