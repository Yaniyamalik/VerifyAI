import React from 'react'
import image1 from '../assets/front.png'
import image2 from '../assets/Blockchain.png'
import image3 from '../assets/AI.png'
import image4 from '../assets/OCR.png'
import image5 from '../assets/API.png'
export const Herosection = () => {
  return (
    <div className='custom-page' >
        <section className="hero container ">
            <div className="hero-content">
                <h1 className="hero-title">
                    <span className="underline">Verify</span> Academic <br/>
                    Certificates Instantly
                </h1>
                <hr/>
                <p className="hero-subtitle">Secure. Reliable. Tamper-Proof.</p>
                <a href="#" className="hero-button">Verify Now</a>
            </div>
            <div className="hero-image">
                <img src={image1} alt="A secure document graphic"/>
            </div>
        </section>

        
        <section className="powered-by container">
            <span>Powered By</span>
            <img src={image2} alt="Blockchain Logo"/>
            <img src={image3} alt="AI Logo"/>
            <img src={image4} alt="OCR Logo"/>
            <img src={image5} alt="API Logo"/>
        </section>
  
    </div>
  )
}
