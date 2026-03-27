import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // create the four states
  const[username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[phone,setPhone]=useState("")

  // 3 states
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  // create a  fucntion to handle submit
  const handleSubmit=async(e)=>{
    e.preventDefault()

    // set loading
    setLoading("Please wait...")

    // prepare data 
    const formData=new FormData()

    formData.append("username",username)
    formData.append("email",email)
    formData.append("password",password)
    formData.append("phone",phone)

    try {
      const response=await axios.post("http://obaah.alwaysdata.net/api/signup",formData)
      setSuccess(response.data.message)
      setLoading("")

      // set fields to empty
      setUsername("")
      setEmail("")
      setPassword("")
      setPhone("")
      setLoading("")
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4">
        <h1>Signup</h1>
        {/* {binding} */}
        <h2 className='text-primary'>{loading && (<div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped progress-bar-animated" style={{width:100}}></div>
</div>)}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder='Enter Username' className='form-control' onChange={(e)=>setUsername(e.target.value)} required/><br />
          <input type='email'placeholder='Enter Email' className='form-control' onChange={(e)=>setEmail(e.target.value)}required/><br />
          <input type='password'placeholder='Enter Password'className='form-control' onChange={(e)=>setPassword(e.target.value)}required/><br />
          <input type='tel'placeholder='Enter Phone Number'className='form-control' onChange={(e)=>setPhone(e.target.value)}required/><br />
          <input type="submit" value="Signup" className='btn btn-primary w-100' />

        </form>
         <p>Already have an Account ?<Link to='/Signin'>Signin</Link></p> 
        </div>      
    </div>
  )
}

export default Signup
