import React from 'react'

const Footer = () => {
  return (
    <div className='row'>
        <div className='col-md-12'>
        <div className='col-md-12 bg-success '>
            <h3>Connect with us</h3><br />
            <a href="https://x.com">
            <img src="img/x.png" alt="" className='ms-3 me-3'/></a>
            <a href="https://instagram.com">
            <img src="img/in.png" alt="" className='ms-3 me-3'/>
            </a>
            <a href="https://facebook.com">
            <img src="img/fb.png" alt="" className='ms-3 me-3' />
            </a>

        </div>
        <div className='col-md-12 bg-success'>
            <h3>About Us </h3>
            <p>You can access through the internet or visit our Offices at the Two Rivers Mall</p>
            <h3>Contact us</h3>
            <p>Telphone:+254 791 217 610</p>
            <a href="obaanormanh@gmail.com" className='text-dark'>obaahnorman@gmail.com</a>
            <p className='bg-danger'> Developed By Obaah.&copy; 2026 All rights reserved</p>
        </div>
        </div>
      
    </div>
  )
}

export default Footer
