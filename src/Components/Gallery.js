import React from 'react'
import './Gallery.css'
import galleryimg1 from '../Image/Rectangle 20.jpg'
import galleryimg2 from '../Image/Rectangle 19.jpg'
import galleryimg3 from '../Image/Rectangle 4 (2).jpg'
import galleryimg4 from '../Image/Rectangle 20 (1).jpg'
import galleryimg5 from '../Image/Rectangle 19 (1).jpg'
import galleryimg6 from '../Image/Rectangle 4 (3).jpg'
import galleryimg7 from '../Image/Rectangle 16.jpg'
import galleryimg8 from '../Image/Rectangle 23.jpg'
import galleryimg9 from '../Image/Rectangle 22.jpg'
import galleryimg10 from '../Image/Rectangle 21.jpg'
import galleryimg11 from '../Image/Rectangle 23 (1).jpg'
import galleryimg12 from '../Image/Rectangle 22 (1).jpg'
import galleryimg13 from '../Image/Rectangle 21 (1).jpg'


import Fade from "react-reveal/Fade";




function Gallery() {
    return (
        <div>
            <div className='container-fluid gallery-banner-div1'>
                <div className='container '>
                    <div>
                        <Fade bottom distance="1%">
                            <h1 className='gallery-banner-text1'>GALLERY</h1>
                        </Fade>
                        <Fade bottom distance="1%">
                            <div className='d-flex justify-content-center'>
                                <a href='tel:01432655062'><div className='gallery-banner-btn1'>Call - 01432 655062</div></a>
                            </div>
                        </Fade>
                    </div>
                </div>
            </div>


            <div className='container-fluid gallery-img-div1'>
                <div className='container'>
                    <div className='row gallery-img-rowdiv11'>
                        <div className='col-md-4 col-6'>
                            <div >
                                <Fade bottom distance="3%">
                                    <img src={galleryimg1} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg2} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg3} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg4} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg5} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg6} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-12'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg7} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg8} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg9} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>

                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg10} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>


                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg11} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>


                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg12} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>


                        <div className='col-md-4 col-6'>
                            <div>
                                <Fade bottom distance="3%">
                                    <img src={galleryimg13} className='img-fluid' alt="" />
                                </Fade>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Gallery
