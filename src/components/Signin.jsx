import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

    const navigate=useNavigate()
  //  declare 2 states
    const[email,setEmail]=useState("")
    const[password,setPasword]=useState("")

     //  3 states
      const [loading,setLoading]=useState("")
      const [success,setSuccess]=useState("")
      const [error,setError]=useState("")
    

    // function
    const handlesubmit=async(e)=>{
      e.preventDefault()

      // set loading
      setLoading("Please wait...")

      // prepare your  form data
  const formData=new FormData()
  formData.append("email",email)
  formData.append("password",password)

  try {
    const response=await axios.post("http://obaah.alwaysdata.net/api/signin",formData)
    setLoading("")
    setError("")
    console.log(response)
    if(response.data.user){
    setSuccess(response.data.Message)
    navigate("/getproduct")
    }
    else{
      setError(response.data.message)
    }
  
  } catch (error) {

    setLoading("")

    setError(error.Message) 
    
  }
    }
  
  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4">
    <h2>Signin</h2>
    {/* binding */}
    <h2 className='text-warning'>{loading && <div class="progress" role="progressbar" aria-label="Example with label" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style={{width:100}}>25%</div>
</div>}</h2>
    <h2 className='text-success'>{success}</h2>
    <h2 className='text-danger'>{error}</h2>


    <form  action="" onSubmit={handlesubmit}>
      <input type="email" placeholder='Email' className='form-control' onChange={(e)=>setEmail(e.target.value)} /><br />
      <input type="password" placeholder='Password' className='form-control' onChange={(e)=>setPasword(e.target.value)}   /><br />
       <input type="submit" value="Signin"className='btn btn-primary w-100'/>
    </form>
    <p>Don't have an account ? <Link to='/signup'>Signup</Link></p>
      </div>
    </div>
  )
}

export default Signin
