import React from 'react'
import './Home.css'
import bannerimg1 from '../Image/harvesting-combine-field.jpg'
import bannerimg2 from '../Image/unsplash_oJRLiEzZecE (1).jpg'
import bannerimg3 from '../Image/unsplash_IdrzXJQlw5w.jpg'
import bannerimg5 from '../Image/beautiful-shot-fence-leading-house-green-grass-area.jpg'
import bannerimg4 from '../Image/woman-holding-basket-full-vegetables-close-up.jpg'


import mobilebannerimg1 from '../mobileimg/harvesting-combine-field (1).jpg'
import mobilebannerimg2 from '../mobileimg/unsplash_oJRLiEzZecE (2).jpg'
import mobilebannerimg3 from '../mobileimg/unsplash_IdrzXJQlw5w (2).jpg'
import mobilebannerimg4 from '../mobileimg/woman-holding-basket-full-vegetables-close-up (2).jpg'
import mobilebannerimg5 from '../mobileimg/beautiful-shot-fence-leading-house-green-grass-area (1).jpg'


import homejobimg from '../Image/Rectangle 4.jpg'
import mobilehomejobimg from '../mobileimg/Rectangle 4 (4).jpg'

import homejobsvg from '../Image/Group 1000008485.svg'
import servicespic1 from '../Image/Rectangle 9.jpg'
import servicespic2 from '../Image/Rectangle 10.jpg'
import servicespic3 from '../Image/Rectangle 11.jpg'
import servicespic4 from '../Image/Rectangle 6.jpg'
import servicespic5 from '../Image/Rectangle 7.jpg'
import servicespic6 from '../Image/Rectangle 8.jpg'
import servicespic7 from '../Image/Frame 7.jpg'
import servicespic8 from '../Image/Rectangle 12.jpg'
import servicespic9 from '../Image/Frame 8.jpg'
import servicesicon3 from '../Image/Group 1000008489.svg'
import servicesicon2 from '../Image/Group 1000008491.svg'
import servicesicon1 from '../Image/Group 1000008492.svg'
import homelastimg from '../Image/Group 1000008487.png'
import mobilehomelastimg from '../Image/agriculture-farm-clip-art-field-farming-elements-de3fed72a362f15d51c44eb483adcb41 1.svg'


import { Link } from 'react-router-dom'

import Fade from "react-reveal/Fade";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";





function Home() {

  const settings = {
    infinite: true,
    centerPadding: "0px",
    slidesToShow: 3,
    speed: 1000,
    infinite: true,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: "linear",
    dots: 'false',
    arrow: 'false',

    responsive: [

      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding: "40px",
          centerMode: true,
        }
      }
    ]
  };

  return (
    <div>
      <div className='container-fluid homer-banner-div1 pl-0 pr-0'>
        <div className='container-fluid homer-banner-div2'>
          <div className='container homer-banner-div3'>
            <div>
              <Fade bottom distance="1%">
                <h1 className='home-banner-text1'>Do You Need <br></br> Workers</h1>
              </Fade>
              <Fade bottom distance="1%">
                <div className=' justify-content-center d-md-flex d-none'>
                  <a href='tel:01432655062'><div className='home-banner-btn1'>Call - 01432 655062</div></a>
                </div>
              </Fade>
            </div>
          </div>
        </div>
              <Fade bottom distance="0%">

        <div className=' home-banner-img-div1 d-sm-block d-none'>
          <div className='slider-container'>
            <Slider {...settings}>
              <div className='  home-banner-img-coldiv1'>
                <img src={bannerimg1} className='img-fluid for-mobile-responsive-home-img111' />
              </div>
              <div className='  home-banner-img-coldiv1'>
                <img src={bannerimg2} className='img-fluid' />
              </div>
              <div className=' home-banner-img-coldiv1'>
                <img src={bannerimg3} className='img-fluid for-mobile-responsive-home-img222' />
              </div>

              <div className=' home-banner-img-coldiv1'>
                <img src={bannerimg4} className='img-fluid for-mobile-responsive-home-img222' />
              </div>

              {/* <div className=' home-banner-img-coldiv1'>
                <img src={bannerimg5} className='img-fluid for-mobile-responsive-home-img222' />
              </div> */}

            </Slider>

          </div>


          
        </div>




          <div className=' home-banner-img-div1 d-sm-none d-block'>
            <div className='slider-container'>
              <Slider {...settings}>
                <div className='  home-banner-img-coldiv1'>
                  <img src={mobilebannerimg1} className='img-fluid for-mobile-responsive-home-img111' />
                </div>
                <div className='  home-banner-img-coldiv1'>
                  <img src={mobilebannerimg2} className='img-fluid' />
                </div>
                <div className=' home-banner-img-coldiv1'>
                  <img src={mobilebannerimg3} className='img-fluid for-mobile-responsive-home-img222' />
                </div>

                <div className=' home-banner-img-coldiv1'>
                  <img src={mobilebannerimg4} className='img-fluid for-mobile-responsive-home-img222' />
                </div>

                 <div className=' home-banner-img-coldiv1'>
                  <img src={mobilebannerimg5} className='img-fluid for-mobile-responsive-home-img222' />
                </div>

              </Slider>

            </div>



          </div>
        </Fade>

      </div>





      {/* ############# section #### 2 ########## */}

      <div className='container-fluid home-jobsection-div1'>
        <div className='container'>
          <div className=' row'>
            <div className='col-lg-6 d-flex align-items-center home-jobsection-coldiv1'>
              <div>
                <Fade bottom distance="1%">
              <h1 className='home-jobsection-text1'> Welcome to <img src={homejobsvg} /><br /> <span>Hereford Jobs Ltd</span></h1>
                  </Fade>
                  <Fade bottom distance="1%">
                <p className='home-jobsection-text2'>Your trusted partner in providing exceptional temporary and permanent workforce solutions in the UK.</p>
                </Fade>
                <Fade bottom distance="1%">
                <p className='home-jobsection-text2'> Holding a prestigious GLAA license, we specialize in supplying skilled and reliable personnel for the agriculture, horticulture, and associated food processing and packaging industries.</p>
                </Fade>
                <Fade bottom distance="1%">
            <p className='home-jobsection-text2'>Welcome to a world of workforce solutions designed to elevate your productivity and efficiency.</p>
              </Fade>
              <Fade bottom distance="1%">
                <div className=''>
                  <Link to='/contact-us'><div className='home-job-btn1'>Contact Us</div></Link>
                </div>
                </Fade>
                </div>
            </div>
            <div className='col-lg-6 d-sm-flex d-none align-items-center home-jobsection-coldiv2'>
              <Fade bottom distance="1%">
              <img src={homejobimg} className='img-fluid' />
              </Fade>
            </div>

            <div className='col-lg-6 d-sm-none d-flex align-items-center home-jobsection-coldiv2'>
              <Fade bottom distance="1%">
                <img src={mobilehomejobimg} className='img-fluid' />
              </Fade>
            </div>
          </div>
        </div>
      </div>







      {/* ############# section ### 3 ########## */}

      <div className='container-fluid home-services-div1'>
        <div className=''>
          <Fade bottom distance="1%">

          <div className='d-flex home-service-line-maindiv1'>
            <div className='home-service-line1'></div>
            <h1 className='home-service-text1'>Our</h1>
            <div className='home-service-line1'></div>
          </div>
          </Fade>
              <Fade bottom distance="1%">
          <h1 className='home-service-text2'>Services</h1>
          </Fade>
        </div>

        <div className='home-services-pic-maindiv1'>
          <div className='row'>
            <div className='col-lg-3'>
              <div className='row home-services-row'>
                <Fade bottom distance="1%">
                <div className='col-md-12 col-6 d-flex justify-content-center '>
                  <img src={servicespic1} alt="" className='img-fluid ' />
                </div>
                </Fade>
                <Fade bottom distance="1%">
                <div className='col-md-12 col-6 d-flex justify-content-center '>
                  <img src={servicespic2} alt="" className='img-fluid' />
                </div>
                </Fade>
                <Fade bottom distance="1%">
                <div className='col-md-12 col-6 d-flex justify-content-center '>
                  <img src={servicespic3} alt="" className='img-fluid' />
                </div>
                </Fade>
                <Fade bottom distance="1%">
                <div className='col-md-12 col-6 justify-content-center d-md-none d-flex'>
                  <img src={servicespic4} alt="" className='img-fluid' />
                </div>
                </Fade>
              </div>
            </div>

            <div className='col-lg-6 home-services-points-maindiv1'>
              <div className=' for-mobile-reponsive-home-services-points-maindiv1'>

                <div className='home-service-icon-div1 text-center'>
                <Fade bottom distance="1%">
                  <img src={servicesicon1} width='97' />
                  </Fade>
                  <Fade bottom distance="1%">
                  <p>Supply you with highly Professional, Qualified and Motivated Employees.</p>
                  </Fade>
                </div>


                <div className='home-service-icon-div2 text-center'>
                
                <Fade bottom distance="1%">
                    <img src={servicesicon3} width='95'  />
                  </Fade>
                  <Fade bottom distance="1%">
                  <p>As a new company we are ready to offer you great and acceptable conditions.</p>
                  </Fade>
                </div>

                <div className='home-service-icon-div2 text-center'>
               
                <Fade bottom distance="1%">
                    <img src={servicesicon2}  />
                  </Fade>
                <Fade bottom distance="1%">
                  <p>We would appreciate a personal meeting with you, where we could discuss possible future collaborations and opportunities.</p>
                </Fade>
                </div>

              </div>
            </div>


            <div className='col-lg-3 '>
              <div className='row home-services-row'>
                <Fade bottom distance="1%">
                <div className='col-md-12 col-6 d-md-flex d-none justify-content-center '>
                  <img src={servicespic4} alt="" className='img-fluid' />
                </div>
                </Fade>
                <Fade bottom distance="1%">
                <div className='col-md-12 col-6 d-flex justify-content-center'>
                  <img src={servicespic5} alt="" className='img-fluid' />
                </div>
                </Fade>
                <Fade bottom distance="1%">
                <div className='col-md-12 col-6 d-flex justify-content-center '>
                  <img src={servicespic6} alt="" className='img-fluid' />
                </div>
                </Fade>
              </div>
            </div>

            <div className='col-lg-3 col-6 d-flex justify-content-center for-mobile-services-pic7-div1 '>
                <Fade bottom distance="1%">
              <div>
                <img src={servicespic7} alt="" className=' home-service-pic7' />
              </div>
              </Fade>
            </div>

            <div className='col-lg-3 col-6 d-md-none d-flex justify-content-center for-mobile-services-pic9-div1'>
                <Fade bottom distance="1%">
              <div>
                <img src={servicespic9} alt="" className='home-service-pic9' />
              </div>
              </Fade>
            </div>
            <div className='col-lg-6 pl-0 pr-0 for-mobile-services-pic8-div1'>
                <Fade bottom distance="1%">
              <div>
                <img src={servicespic8} alt="" className='home-service-pic8' />
              </div>
              </Fade>
            </div>
            <div className='col-lg-3 d-md-flex d-none justify-content-center'>
                <Fade bottom distance="1%">
              <div>
                <img src={servicespic9} alt="" className='home-service-pic9' />
              </div>
              </Fade>
            </div>

          </div>
        </div>

      </div>









      <div className='container-fluid home-last-img-div11'>
        <div className='container'>
                <Fade bottom distance="1%">
          <div className='d-md-block d-none'>
            <img src={homelastimg} className='img-fluid' />
          </div>
            <div className='d-md-none d-block'>
              <img src={mobilehomelastimg} className='img-fluid' />
            </div>
          </Fade>
        </div>

      </div>

    </div>
  )
}

export default Home
