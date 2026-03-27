import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {

  // declare states
  const[productname,setProductname]=useState("")
  const[productdescription,setProductdescription]=useState("")
  const[productcost,setProductcost]=useState("")
  const[productphoto,setProductphoto]=useState("")

  // states
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  // create a fuction to handle submit
    const handleSubmit=async(e)=>{
      e.preventDefault()

      // set loading
      setLoading("Please wait...")

      // create formdata
      const formData=new FormData()

      formData.append("product_name",productname)
      formData.append("product_description",productdescription)
      formData.append("product_cost",productcost)
      formData.append("product_photo",productphoto)

      try {
        const response=await axios.post("http://obaah.alwaysdata.net/api/add_product",formData)


         setLoading("")
         setError("")
         setSuccess(response.data.Message)

      } catch (error) {
        
         setLoading("")
         setError(error.message)
      }
    }
  return (
    <div className='row justify-content-center mt-3'>
      <div className="col-md-6 card shadow p-4">
        <h1>Upload Products</h1>
        
        {/* binding */}
        <h2 className='text-primary'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>


      <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter Product name' className='form-control'  onChange={(e)=>setProductname(e.target.value)} required/><br />
        <textarea type="text" placeholder='Describe your product' className='form-control'  onChange={(e)=>setProductdescription(e.target.value)} required></textarea><br />
        <input type="text" placeholder='Enter product cost' className='form-control'  onChange={(e)=>setProductcost(e.target.value)} required/><br />
        <input type="file" className='form-control'  onChange={(e)=>setProductphoto(e.target.files[0])} accept='image/*' required/><br />
        <input type="submit" value="Upload Product"className='btn btn-primary w-100' />
      </form>
    </div>
    </div>
  )
}

export default Addproduct

