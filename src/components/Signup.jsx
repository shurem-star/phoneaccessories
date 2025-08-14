import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  const [username, setUsername] = useState("John")
  const [email, setEmail] = useState("john@gmail.com")
  const [phone, setPhone] = useState("0798765432")
  const [password, setPassword] = useState("0987")

  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setErrror] = useState("")

  // 👉 New state for password strength
  const [strengthMessage, setStrengthMessage] = useState("")
  const [strengthColor, setStrengthColor] = useState("")

  // 👉 Function to evaluate password strength
  const checkPasswordStrength = (pass) => {
    let strength = 0

    if (pass.length >= 6) strength++
    if (/[A-Z]/.test(pass)) strength++
    if (/[0-9]/.test(pass)) strength++
    if (/[\W_]/.test(pass)) strength++

    let msg = ""
    let color = ""

    switch (strength) {
      case 0:
      case 1:
        msg = "Very Weak"
        color = "red"
        break
      case 2:
        msg = "Weak"
        color = "orange"
        break
      case 3:
        msg = "Moderate"
        color = "blue"
        break
      case 4:
        msg = "Strong"
        color = "green"
        break
      default:
        msg = ""
        color = ""
    }

    setStrengthMessage(msg)
    setStrengthColor(color)
  }

  const submit = async (e) => {
    e.preventDefault()
    setLoading("Please wait as we upload your data")

    try {
      const formdata = new FormData()
      formdata.append("username", username)
      formdata.append("email", email)
      formdata.append("phone", phone)
      formdata.append("password", password)

      const response = await axios.post("https://reshum.pythonanywhere.com/api/signup", formdata)
      setLoading("")
      setSuccess(response.data.message)
    } catch (error) {
      setLoading("")
      setErrror(error.message)
    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4">
        <h1>Sign Up</h1>

        <h3 className="text-warning">{loading}</h3>
        <h3 className="text-success">{success}</h3>
        <h3 className="text-danger">{error}</h3>

        <form className='text-start p-5' onSubmit={submit}>
          <label>Username</label>
          <input type="text" className='form-control' placeholder='Enter username'
            onChange={(e) => setUsername(e.target.value)} />

          <label>Email</label>
          <input type="email" className='form-control' placeholder='Enter email'
            onChange={(e) => setEmail(e.target.value)} />

          <label>Phone</label>
          <input type="number" className='form-control' placeholder='Enter phone number'
            onChange={(e) => setPhone(e.target.value)} />

          <label>Password</label>
          <input type="password" className='form-control' placeholder='Enter password'
            onChange={(e) => {
              setPassword(e.target.value)
              checkPasswordStrength(e.target.value)
            }} />
          
          {/* Strength message */}
          {strengthMessage && (
            <small style={{ color: strengthColor, fontWeight: "bold" }}>
              Strength: {strengthMessage}
            </small>
          )}
          <br /><br />

          <input type="submit" value="Sign Up" className='form-control btn btn-primary' />
        </form>

        <Link to="/signin">Already have an account? Click to sign in</Link>
      </div>
    </div>
  )
}

export default Signup