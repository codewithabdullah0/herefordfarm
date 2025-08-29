import React from 'react'
import './Contact.css'
import Fade from "react-reveal/Fade";


function Contact() {
  return (
    <div>
      <div className='container-fluid contact-banner-div1'>
        <div className='container'>
          <div>
                        <Fade bottom distance="1%">
            <h1 className='contact-banner-text1'>get in touch</h1>
            </Fade>
            <div className='contact-form-div11'>
              <div>

                <Fade bottom distance="0%">
                <form>
                  <div class="form-row">
                    <div class="col-md-6">
                      <input type="text" class="form-control" placeholder="Name" />
                    </div>
                    <div class="col-md-6">
                      <input type="text" class="form-control" placeholder="E-Mail" />
                    </div>

                    <div class="col-md-6">
                      <input type="text" class="form-control" placeholder="Phone" />
                    </div>
                    <div class="col-md-6">
                      <input type="text" class="form-control" placeholder="Company" />
                    </div>

                    <div class="col-12">
                          <textarea class="form-control"  placeholder="Message..." rows="5"></textarea>
                    </div>
                    <div className='d-md-flex d-block justify-content-end w-100'>
                      <a href=''><div className='contact-banner-btn1 '>Submit</div></a>
                    </div>
                  </div>
                </form>
                </Fade>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
