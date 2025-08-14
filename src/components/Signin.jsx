
import axios from 'axios'
import React,{useState} from 'react'
import { Link } from 'react-router-dom'
const Signin = () => {
  // initialize the 2 states 
  const[email,setEmail]=useState('john@gmail.com')
  const[password,setPassword]=useState('1234')

  // three states for posting data 
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")
  
  // function to post data 
  const submit = async(e)=>{
    // prevent browser from refreshing
    e.preventDefault() 
    setLoading('please wait as we upload data')
    try {
      // create an envelope to carry your data 
      // envelope name is formdata
      const formdata =new FormData ()
      formdata.append('email',email)
      formdata.append('password',password)
      
      const response = await axios.post("https://reshum.pythonanywhere.com/api/signin ",formdata)
      setLoading("")
      setSuccess(response.data.message)
      // save user to local storage 
      if (response.data.user){
        localStorage.setItem("user",JSON.stringify (response.data.user))
        // redirect user to home page 
        window.location.href = '/';
      }
    } catch (error) {
      setLoading("")
      setError(error.message)

      
    }
  }


  return (
    <div className='bg-warning'>
    <div className='row justify-content-center mt-4 '>
    <div className="col-md-6 card shadow p-4">
    <h1>Sign In</h1>
     {/* bind the variables  */}
     <h2 className="text-warning">{loading}</h2>
     <h2 className="text-success">{success}</h2>
     <h2 className="text-danger">{Error}</h2>
      <form action="" className='text-start p-5' onSubmit={submit}>
      <input type="email" placeholder='Email' className='form-control' onChange={(e)=> setEmail (e.target.value)} /><br />
      <input type="password" placeholder='Password' className='form-control' onChange={(e)=> setPassword (e.target.value)} /><br />
      <input type="submit" value='Sign in' className='form-control btn btn-danger' />
      </form>
       {/* link to go to signin page  */}
       <Link to="/signup">Don't have an account? Click to sign up</Link>
    </div>
    </div>
    </div>
  )
}

export default Signin