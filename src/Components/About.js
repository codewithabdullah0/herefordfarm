import React from 'react'
import './About.css'
import aboutimg1 from '../Image/Rectangle 4 (1).jpg'
import aboutimg2 from '../Image/Rectangle 5.jpg'
import aboutimg3 from '../Image/Rectangle 6 (1).jpg'
import aboutimg4 from '../Image/Rectangle 7 (1).png'

import Fade from "react-reveal/Fade";



function About() {
    return (
        <div className='about-main-div22'>
            <div className='container-fluid about-banner-div1'>
                <div className='container about-banner-div2'>
                    <div>
                        <Fade bottom distance="1%">
                            <h1 className='about-banner-text1'>About <br className='d-md-none d-block' /> our work</h1>
                        </Fade>
                        <Fade bottom distance="1%">
                            <div className='d-flex justify-content-center'>
                                <a href='tel:01432655062' ><div className='home-banner-btn1'>Call - 01432 655062</div></a>
                            </div>
                        </Fade>
                    </div>
                </div>
            </div>


            <div className='container-fluid about-sec2-div1'>
                <div className='container'>
                    <div className='row about-sec2-rowdiv11'>

                        <div className='col-lg-6 about-sec2-coldiv22 d-md-none d-block'>
                            <div>
                                <Fade right distance="7%">
                                    <img src={aboutimg1} alt="" className='img-fluid' />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv11'>
                            <div>
                                <Fade left distance="7%">
                                    <p>Hereford is a leading workforce solutions provider based in the UK, recognized for our unwavering commitment to excellence and our prestigious GLAA license. Specializing in the supply of temporary and permanent personnel, we are dedicated to serving the unique staffing requirements of the agriculture, horticulture, and associated food processing and packaging industries.</p>
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv22 d-md-block d-none'>
                            <div>
                                <Fade right distance="7%">
                                    <img src={aboutimg1} alt="" className='img-fluid' />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv11 about-for-mobile-responsive-div33'>
                            <div>
                                <Fade left distance="7%">
                                    <img src={aboutimg2} alt="" className='img-fluid' />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv22'>
                            <div>
                                <Fade right distance="7%">
                                    <p>What sets us apart is our smaller, close-knit team that takes immense pride in delivering top-notch services. With a focus on quality and reliability, we ensure that each member of our skilled workforce is carefully selected to meet the specific needs of your business.</p>
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv22 d-md-none d-block about-for-mobile-responsive-div33'>
                            <div>
                                <Fade right distance="7%">
                                    <img src={aboutimg3} alt="" className='img-fluid' />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv11'>
                            <div>
                                <Fade left distance="7%">
                                    <p>Our comprehensive understanding of the intricacies within the agriculture, horticulture, and food processing sectors enables us to provide tailored solutions that drive efficiency and success for your operations. At Hereford, we don't just offer workforce solutions; we forge partnerships that contribute to the growth and prosperity of your business.</p>
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv22 d-md-block d-none'>
                            <div>
                                <Fade right distance="7%">
                                    <img src={aboutimg3} alt="" className='img-fluid' />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv11 about-for-mobile-responsive-div33'>
                            <div>
                                <Fade left distance="7%">
                                    <img src={aboutimg4} alt="" className='img-fluid' />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-lg-6 about-sec2-coldiv22'>
                            <div>
                                <Fade right distance="7%">
                                    <p>Explore the unparalleled quality of service, depth of expertise, and personalized approach that define our company. We invite you to experience the difference with Hereford, where your success is our priority. Welcome to a collaborative journey toward enhanced productivity and operational excellence.</p>
                                </Fade>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
