import axios from 'axios'
import React, { use, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Booking = () => {
  const navigate=useNavigate()

  const[products,setProducts]=useState([])
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")

  const getProduct=async()=>{
    setLoading("Please wait we are retriving the products...")

    try {
      const response=await axios.get("http://obaah.alwaysdata.net/api/get_product")
      setLoading("")
      setError("")
      setProducts(response.data)
    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }

  useEffect(()=>{
    getProduct()
  },[])

  const imgurl="http://obaah.alwaysdata.net/static/images/"

  return (

    <div className='row justify-content-center'>
      <div className='col-md-6'> 
      <h2 className='mt-3'>Available Products</h2>

      <nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <form class="d-flex" role="search">
      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
      <button class="btn btn-outline-success" type="submit">Search</button>
    </form>
  </div>
</nav>
</div>





      <div class="col-md-12">
              <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
                <div class="carousel-inner">
                  {/* <!-- image one --> */}
                  <div class="carousel-item active">
                  <img src="img/Melbourne-slider.webp" alt="" class="w-100"  height="400px"/>
                  </div>
                  {/* <!-- image two --> */}
                   <div class="carousel-item">
                    <img src="img/turkey.avif" alt=""  class="w-100"  height="400px"/>
                   </div>
                   {/* <!-- imqage three --> */}
                    <div class="carousel-item">
                    <img src="img/Singapore-1-slider.webp" alt=""  class="w-100"  height="400px" />
                    </div>
                    {/* <!-- image four --> */}
                     <div class="carousel-item">
                      <img src="img/seychells.webp" alt="" class="w-100"  height="400px" />
                     </div>
                </div>

                <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                  <span class="carousel-control-prev-icon bg-danger "></span>
                </a>
                <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
                  <span class="carousel-control-next-icon bg-danger"></span>
                </a>
              </div>
            </div>


      {/* binding */}
      <h2 className='text-success'>{loading}</h2>
      <h2 className='text-danger'>{error}</h2>

      {/* map the ray */}
      {products.map((product)=>(
      <div className="col-md-4 justify-content-center p-2">
        <div className="card shadow">
          <img src={imgurl+product.product_photo} alt="" width="100%" height="350px" />

          <div className="card-body">
            <h5 className='mt-3'>{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b><br />
            <button className='btn btn-outline-info w-100' onClick={()=>navigate("/mpesa",{state:{product}})}>Purchase Now</button>
          </div>
        </div>
      </div>
      ))}

    </div>
  )
}

export default Booking
