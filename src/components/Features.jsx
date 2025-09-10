import React from 'react'
import image1 from '../assets/verifyai.png'
export const Features = () => {
  const features =[
    {id:1,title:"Smart Document Verification",description:"Leverages AI + OCR to detect fake or tampered documentsby analyzing texts,signatures and hidden modifications.",image:image1,color:'#DBEAFE'},
    {id:2,title:"Multi-Format Support",description:"Support verifcationn for pdfs,images and scanned copies of Ids,certificate and legal documents",image:image1,color:'#15898133'},
    {id:3,title:"Real Time Results",description:"Instant document validation with live status(valid,suspicious,fake) for faster decision making.",image:image1,color:'#45A6C280'},
    {id:4,title:"Role Based Access(Admin and Verifier",description:"Admin manages users, analytics and reports while verifiers perform document checks with restricted access control.",image:image1,color:'#D9F2F7'},
    {id:5,title:"Secure Storage and History",description:"All Verified documents and recordss are stored sescurely in encrypted databases with easy history tracking for audits",image:image1,color:'#F1F5F9'},
    {id:6,title:"Detailed Dashboard",description:"Provide Modern dashboard with analytics, exportable reports ",image:image1,color:'#F1F1F1'},
  ]
  return (
    <div>
    <section className="SideHero">
        <div class="container">
            <h3>Features</h3>
            <div class="feature-grid">
                {features.map((features)=>(
                  <article className="feature-card" key={features.id} style={{backgroundColor:features.color}}>
                    <img src={features.image} alt={features.title} className="feature-image"/>
                    <div class="feature-content">
                        <h4><a href="#">{features.title}</a></h4>
                        <p>{features.description}</p>
                    </div>
                  </article>
                ))}
                
            </div>
        </div>
    </section>

   

</div>
  )
}

