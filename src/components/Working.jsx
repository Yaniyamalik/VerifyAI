import React from 'react'
import video from '../assets/app.mp4'
export const Working = () => {
  return (
    <div>
        <section className="hero container">
        <div className="hero-content">
            <h1 className="hero-title">
                <span className="underline">Understand</span> the <br />
                Working behind it
            </h1>
            <p className="hero-subtitle">Secure - Only verified members can access<br /> Reliable - No data leaks<br />Tamper
                Proof - Blockchain technology ensures data integrity </p>
            <a href="#" className="hero-button">More About App</a>
        </div>
        <div className="hero-image">
            <video width="350" height="444" controls>
                <source src={video} type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
     </section>
    </div>
  )
}
