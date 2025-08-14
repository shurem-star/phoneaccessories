import React from 'react'
import { Link,useNavigate } from 'react-router-dom';

const Navbar = () => {
  // retrieve user from local storage 
  const loggeduser =JSON.parse( localStorage.getItem("user"));

  // handle logout function 
  let navigate=useNavigate()

  const handlelogout=()=>{
    localStorage.removeItem("user")
    // redirect user to signin
    navigate("/signin")
  }

  return (
    <div>
        <nav class="navbar navbar-expand-lg bg-body-tertiary ">
  <div class="container-fluid bg-info">
    <a class="navbar-brand text-success" href="#">Phone Accessories </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active text-danger" aria-current="page" href="/signup">Signup</a>
        </li>
        <li class="nav-item">
          <a class="nav-link text-secondary" href="/signin">Signin</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active text-dark" href="/">Getproducts</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active text-warning" href="/addproduct">Addproducts</a>
        </li>
        
      </ul>

    </div>
    {/* right hand of navbar */}
    <div className='ms-auto d-flex allign-items-center gap-3'>
      {/* logged in :{loggeduser.email} */}
      {/* check if user is logged in  */}
      {/* if YES,show welcome message and logout button  */}
      {
      loggeduser ? (<div className='navbar-nav d-flex allign-items-center'> 
        {/* show welcome message and logged out button  */}
        <span className='text-success'>
          logged in :{loggeduser.username}
        </span>
        {/* loggout button  */}
        <button className='btn btn-outline-secondary' onClick={handlelogout}>logout</button>
         </div>): (<div className='Navbar-nav'> 
          {/* show sign in button and sign up button  */}
          <Link to="/signin" className='btn btn-outline-secondary me-2'>Signin</Link>
          <Link to="/signup" className='btn btn-secondary'>Signup</Link>
           </div>)
      }
    </div>
  </div>
  {/* handlelogout */}
</nav>
    </div>
  )
}

export default Navbar