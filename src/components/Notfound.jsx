import React from 'react'
import { Link } from 'react-router-dom'

const Notfound = () => {
  return (
    <div>
        <h1>404</h1>
        <h1>Page Not found</h1>
        <p>sorry,the page your looking for doesn't exist.</p>
        <Link to="/" classname='btn btn-secondary m-2'>Go Back Home </Link>
    </div> 
  )
}

export default Notfound