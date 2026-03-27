import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  const {product}=useLocation().state ||{}
  const [phone,setPhone]=useState("")
  const[message,setMassage]=useState("")

  const imgurl="http://obaah.alwaysdata.net/static/images/"
  const handleSubmit=async(e)=>{
      e.preventDefault()
      setMassage("Please wait as we process your request...")

      const formData=new FormData()
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)

      const response=await axios.post("https://obaah.alwaysdata.net/api/mpesa_payment",formData)
      setMassage(response.data.message)
  }
  return (

    <div className='row justify-content-center'>
      <h2 className="text-success">Lipa na Mpesa</h2>
      <h2 className='text-danger'>{message}</h2>

      <div className="col-md-6">
        <div className="card shadow">
          <img src={imgurl+product.product_photo} alt="" width="60%" height="80%" className='m-auto'/>

          <div className="card-body mt-3" >
            <h5>{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <b className='text-warning'>{product.product_cost}</b>

            <form action="" onSubmit={handleSubmit}>
              <input type="tel" className='form-control' placeholder='Enter Phone(254xxxxxxx)' onChange={(e)=>setPhone(e.target.value)} /><br />
              <button type='submit' className='btn btn-outline-success w-100'> Make Payment</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Mpesa
