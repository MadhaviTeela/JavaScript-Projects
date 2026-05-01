import React,{useState} from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function FormEvents() {

  const notify = () => toast("Your data s uploaded Successfully!")

  const [userName,setUserName] = useState('')
  const [newUserDetails,setNewUserDetails] = useState()

  const getUserName = (event) => {
    //console.log(event.target.value);
    setUserName(event.target.value) 
  } 
  const userDetails = (e) => {
    //preventing Page refreshing
    e.preventDefault()
    setNewUserDetails(userName)
    notify()
  }
  return (
    <section className='formSection'>
      {/* <h2>Hello,{userName}</h2> */}
      <h2>Hello,{newUserDetails}</h2>
      <ToastContainer />
    <div className='inputDiv'>FormEvents
      <form onSubmit = {userDetails}>
       <input type="text" placeholder ="Enter some text" onChange = {getUserName}/>
<button className='btn'/*onClick = {userDetails}*/ type = 'submit'>Submit</button>
</form>
    </div>
    </section>
  )
}

export default FormEvents