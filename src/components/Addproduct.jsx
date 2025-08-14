import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {
  // initialize 4 states 
  const[product_name,setProductName]= useState('')
  const[product_description,setProductDescription]= useState('')
  const[product_cost,setProductCost]= useState('')
  const[product_photo,setProductPhoto]= useState('')

  // update values for 4 states 

  // Three states for posting data 
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")
  // function post data 
  const submit=async(e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    try {
      // create an envelope
      const formdata =new FormData()
      formdata.append("product_name",product_name )
      formdata.append("product_description",product_description)
      formdata.append("product_cost",product_cost)
      formdata.append("product_photo",product_photo)

      const response = await axios.post("https://reshum.pythonanywhere.com/api/addproduct",formdata)
      setLoading("")
      setSuccess(response.data.message)
    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4">
        <h1>Add Products</h1>
        {/* bind the variables  */}
           <h2 className="text-warning">{loading}</h2>
           <h2 className="text-success">{success}</h2>
           <h2 className="text-danger">{error}</h2>
        <form action="" onSubmit={submit}>
          <label htmlFor="">Product Name</label><br />
          <input type="name" className='form-control' placeholder='Enter Product Name' onChange={(e)=> setProductName (e.target.value)}  required/><br />
          <label htmlFor="">Description</label><br />
          <textarea name="" id="" cols="30" rows="7" placeholder='Describe your Product' className='form-control' onChange={(e)=> setProductDescription(e.target.value)} required></textarea><br />
          <label htmlFor="">Cost(kshs)</label><br />
          <input type="name" className='form-control' placeholder='Enter Product Cost' onChange={(e)=> setProductCost (e.target.value)} required /><br />
          <label htmlFor="">Product Photo</label><br />
          <input type="file" className='form-control' onChange={(e)=> setProductPhoto (e.target.files[0])} required accept='image/*'/><br />
          <input type="submit" value='Add Product' className='form-control btn btn-primary' />
        </form>
      </div>
    </div>
  )
}

export default Addproduct