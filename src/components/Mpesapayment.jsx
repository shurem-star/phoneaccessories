import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesapayment = () => {
  const {product} = useLocation().state||{}
// define two states 
const[phone,setPhone]=useState("")
const[amount,setAmount]=useState("")

// three states for posting data 
const[loading,setLoading]=useState("")
const[success,setSuccess]=useState("")
const[error,setError]=useState("")

// function to post data
const handlePayment = async(e)=>{
  // prevent browser from refreshing
  e.preventDefault() 
  setLoading('please wait as we upload data')
try {
 // create an envelope
 const formdata =new FormData()
 formdata.append("phone",phone )
 formdata.append("amount",1)
 

  const response = await axios.post("https://reshum.pythonanywhere.com/api/mpesa_payment",formdata)
  setLoading("")
  setSuccess(response.data.message)
  
} catch (error) {
  setLoading("")
  setError(error.message)
  
}
}

// give path to the image 
const imagepath = "https://reshum.pythonanywhere.com/static/images/"
  return (
    <div className='row justify-content-center mt-4'>
      <h1>Make Payment - Lipa na  MPESA</h1>
      {/* bind the variables  */}
     <h2 className="text-warning">{loading}</h2>
     <h2 className="text-success">{success}</h2>
     <h2 className="text-danger">{Error}</h2>
      <div className='col-md-6 card shadow p-2 '>
        <img src={imagepath + product.product_photo} alt="" height={500} />   <br />     
        <h6 className='text-info text-start' >{product.product_name}</h6>
        <p className='text-start'>{product.product_description}</p><br />
        <b className='text-warning text-start'>{product.product_cost}</b><br />
        <form action="" onSubmit={handlePayment}>
        <input type="number" placeholder='Enter phone (2547XXXXXXXX)' className='form-control' onChange={(e)=> setPhone (e.target.value)} /> <br />        
        <input type="submit" value={'Make Payment'} className='form-control btn btn-success w-100' />
        </form>
      </div>

    </div>
  )
}

export default Mpesapayment