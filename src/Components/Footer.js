import React from 'react'
import './Footer.css'
import footerlogo from '../Image/Group (18).svg'
import socialicon1 from '../Image/Vector (1).svg'
import socialicon2 from '../Image/Vector (3).png'
import socialicon3 from '../Image/Vector (4).png'
import { Link } from 'react-router-dom'



function Footer() {
  return (
    <div>
      <div className='container-fluid footer-div1 pl-0 pr-0'>
        <div className='container'>
          <div className='footer-line-svg'></div>
          <div className='row'>

            <div className='col-lg-4 footer-col-div3 d-lg-none d-flex justify-content-center '>
              <div>
                <Link to='/'>
                <img src={footerlogo} alt="" />
                </Link>
              </div>
            </div>


            <div className='col-lg-4 footer-col-div2'>
              <div>
                <h1>Address</h1>
                <p>The Priebe Building, Red Barn Drive, Hereford, HR49DX</p>
                <div className='footer-social-icon-div1 d-md-flex d-none'>
                  <img src={socialicon1} alt="" />
                  <img src={socialicon2} alt="" />
                  <img src={socialicon3} alt="" />
                </div>
              </div>
            </div>

            <div className='col-lg-4 footer-col-div3 d-md-flex d-none justify-content-center'>
              <div>
                <Link to='/'>
                  <img src={footerlogo} alt="" />
                </Link>
              </div>
            </div>

            <div className='col-lg-4 footer-col-div4'>
              <div>
                <h1>Contact</h1>
                <p>Hereford Jobs Ltd</p>
                <p>01432 655062</p>
                <p>Info@herefordjobs.co.uk</p>
                <div className='footer-social-icon-div1 d-md-none d-flex justify-content-center'>
                  <img src={socialicon1} alt="" />
                  <img src={socialicon2} alt="" />
                  <img src={socialicon3} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='footer-copyright-div1'>
          <p>Copyright © 2024 Hereford Jobs Ltd - Design and Develop By Flograb</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
