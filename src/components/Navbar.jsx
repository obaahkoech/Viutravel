import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='row'>
        <div className="col-md-12">
            <div className="navbar navbar-expand-lg ">
                     <div className="container-fluid">
                <Link className='navbar-brand text-white'>Panoramic Travels:</Link>
                <button className='navbar-toggler' type="button" data-bs-toggle="collapse" data-bs-target="#navbarnav"> 
                    <span className='navbar-toggler-icon'></span>
                </button>

           
                    <div className="collapse navbar-collapse" id="navbarnav">
                        <div className="navbar-nav me-auto">
                            <div className="nav-item">
                                <Link to="/addproduct" className='nav-link text-white'>Add Product</Link>
                            </div>
                            <div className="nav-item">
                                <Link to="/booking" className='nav-link text-white'>Booking</Link>
                            </div>
                        </div>
                        <div className="navbar-nav ms-auto">
                        <div className="nav-item">
                            <Link to="/signin" className='nav-link text-white'>Signin</Link>
                        </div>
                        <div className="nav-item">
                            <Link to="/signup" className='nav-link text-white'>Signup</Link>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Navbar
