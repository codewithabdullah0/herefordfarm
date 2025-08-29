import React, { useState, useEffect } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import logo from '../Image/Group (18).svg'
import { useLocation } from 'react-router-dom'


function Navbar() {
     const location = useLocation()
    const [navcolor, setnavcolor] = useState(false);

    useEffect(() => {
      if(location.pathname == '/gallery'){
        setnavcolor(true)
      }else{
         setnavcolor(false)
      } 
    }, [location]);

    const [toggle, settoggle] = useState(true);

    return (
        <div>
            <div className="container-fluid d-lg-block d-none">
                <nav class="navbar navbar-div  navbar-expand-lg navbar-light">
                    <div className="container-fluid">
                        <div className="col-5 navbar-div2 ">
                            <ul class="navbar-nav">

                                 <li class="nav-item">
                                    <Link className={`${!navcolor ? "nav-link navbar-text1" : "nav-link dark-navbar-text1" 
                                        }`} to="/">
                                       Home
                                    </Link>
                                </li>

                                <li class="nav-item">
                                    <Link className={`${!navcolor ? "nav-link navbar-text1" : "nav-link dark-navbar-text1"
                                        }`} to="/about">
                                        About Us
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="col-2  navbar-img">
                            <Link class="navbar-brand" to="/">
                                <img className="" src={logo} width='96' alt="" />
                            </Link>
                        </div>

                        <div className="col-5 navbar-div3">
                            <ul class="navbar-nav ">
                                <li class="nav-item ">
                                    <Link className={`${!navcolor ? "nav-link navbar-text1" : "nav-link dark-navbar-text1"
                                        }`} to="/gallery">
                                       Gallery
                                    </Link>
                                </li>
                                <li class="nav-item">
                                    <Link className={`${!navcolor ? "nav-link navbar-text1" : "nav-link dark-navbar-text1"
                                        }`} to="/contact-us">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>



















            <div>
                <nav class="navbar mobile-navbar-div1 d-flex d-lg-none  ">
                    <button
                        class="navbar-toggler mobile-nav-toogler"
                        type="button"
                        // data-toggle="collapse"
                        data-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                        onClick={() => settoggle(!toggle)}
                    >
                        <div className='nav-btn-linemain'>
                            <div className='nav-btn-lin11'></div>
                            <div className='nav-btn-lin22'></div>
                            <div className='nav-btn-lin22'></div>
                        </div>
                       
                    </button>

                    <Link class="navbar-brand" to="/" onClick={() => settoggle(true)}>
                        <img src={logo} className="" width="78" />
                    </Link>

                    <div
                        class={`${toggle
                            ? "navbar-collapse mobile-navbar-div2"
                            : "navbar-collapse mobile-navbar-div2 show"
                            } `}
                        id="navbarSupportedContent"
                    >
                        <ul class="navbar-nav mx-auto">

                            
                            <li className="nav-item mobile-nav-item home1">
                                <Link
                                    class="nav-link"
                                    to="/"
                                    onClick={() => {
                                        settoggle(!toggle);
                                    }}
                                >
                                    Home
                                </Link>
                            </li>


                            <li className="nav-item mobile-nav-item home1">
                                <Link
                                    class="nav-link"
                                    to="/about"
                                    onClick={() => {
                                        settoggle(!toggle);
                                    }}
                                >
                                    About Us
                                </Link>
                            </li>
                            

                            <li className="nav-item mobile-nav-item home1">
                                <Link
                                    class="nav-link"
                                    to="/gallery"
                                    onClick={() => {
                                        settoggle(!toggle);
                                    }}
                                >
                                    Gallery
                                </Link>
                            </li>


                            <li className="nav-item mobile-nav-item home1">
                                <Link
                                    class="nav-link"
                                   to="/contact-us"
                                    onClick={() => {
                                        settoggle(!toggle);
                                    }}
                                >
                                Contact Us
                                </Link>
                            </li>

                        </ul>
                    </div>

                    <div className='d-flex align-items-center nav-phone-svg'>
                        <a>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15.8237 15.7245L14.3371 17.9445C10.6038 16.3845 7.61734 13.3858 6.05604 9.6431L8.27083 8.16974C9.48147 7.3644 9.85067 5.7524 9.10935 4.50039L7.02542 0.981683C6.5921 0.249676 5.74423 -0.127662 4.90959 0.0390062L4.8868 0.0429939C1.47355 0.725667 -0.710535 4.15639 0.21211 7.51242C2.39339 15.4485 8.57872 21.6152 16.4972 23.7886C19.8531 24.7099 23.2782 22.5232 23.9609 19.1112C24.1275 18.2792 23.7517 17.4338 23.0237 16.9992L19.4997 14.8978C18.2478 14.1525 16.6344 14.5151 15.8237 15.7245Z" fill="black" />
                            </svg>

                        </a>

                    </div>
                </nav>
            </div>
        </div>
    );
}

export default Navbar
